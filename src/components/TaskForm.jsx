import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateTask } from '../hooks/useCreateTask'
import { useUpdateTask } from '../hooks/useUpdateTask'
import { Button } from './Button'
import { Input } from './Input'
import { Select } from './Select'
import styles from '../styles/components/TaskForm.module.css'

const scheme = z.object({
  title: z.string().trim().min(1, 'Informe o título da tarefa.'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  term: z.string().optional(),
})

function TaskForm({ taskBeingEdited, onSave, onCancel }) {
  const [generalError, setGeneralError] = useState(null)
  const editing = Boolean(taskBeingEdited)
  const idBase = useId()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(scheme),
    defaultValues: {
      title: taskBeingEdited?.title ?? '',
      priority: taskBeingEdited?.priority ?? 'medium',
      term: taskBeingEdited?.term ?? '',
    },
  })

  const { create } = useCreateTask()
  const { update } = useUpdateTask()

  async function uponSubmission(data) {
    setGeneralError(null)
    const payload = { ...data, term: data.term || null }
    try {
      if (editing) {
        await update(taskBeingEdited.id, payload)
      } else {
        await create(payload)
        reset()
      }
      onSave?.()
    } catch (error) {
      setGeneralError(error.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(uponSubmission)} className={styles.form} noValidate>
      <Input
        label="Título"
        id={`${idBase}-title`}
        placeholder="O que você precisa fazer?"
        error={errors.title?.message}
        {...register('title')}
      />
      <div className={styles.line}>
        <Select label="Prioridade" id={`${idBase}-priority`} {...register('priority')}>
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
          <option value="urgent">Urgente</option>
        </Select>
        <Input
          label="Prazo (opcional)"
          id={`${idBase}-term`}
          type="date"
          error={errors.term?.message}
          {...register('term')}
        />
      </div>
      {generalError ? (
        <p role="alert" className={styles.generalError}>
          {generalError}
        </p>
      ) : null}
      <div className={styles.actions}>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        ) : null}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : editing ? 'Salvar alterações' : '+ Adicionar tarefa'}
        </Button>
      </div>
    </form>
  )
}

export { TaskForm }
