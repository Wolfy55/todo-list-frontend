import { AlertTriangle, Calendar, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useUpdateTask } from '../Hooks/useUpdateTask'
import { useDeleteTask } from '../Hooks/useDeleteTask'
import { isLate, formatTerm } from '../Utils/task'
import { Button } from './Button'
import { Card } from './Card'
import { Modal } from './Modal'
import { PriorityBadge } from './PriorityBadge'
import { TaskForm } from './TaskForm'
import styles from '../styles/components/TaskCard.module.css'

function TaskCard({ task, onAlterada }) {
  const [editando, setEditando] = useState(false)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  const [erro, setErro] = useState(null)
  const { update, sending: alternando } = useUpdateTask(onAlterada)
  const { excluir, enviando: excluindo } = useDeleteTask(onAlterada)
  const concluida = task.status === 'completed'
  const atrasada = isLate(task)

  async function aoAlternarStatus() {
    setErro(null)
    try {
      await update(task.id, { status: concluida ? 'pending' : 'completed' })
    } catch (error) {
      setErro(error.message)
    }
  }

  async function aoConfirmarExclusao() {
    setErro(null)
    try {
      await excluir(task.id)
      setConfirmandoExclusao(false)
    } catch (error) {
      setErro(error.message)
    }
  }

  return (
    <Card className={`${styles.card} ${concluida ? styles.concluida : ''}`}>
      <div className={styles.linha}>
        <input
          type="checkbox"
          checked={concluida}
          onChange={aoAlternarStatus}
          disabled={alternando}
          aria-label={concluida ? 'Reabrir tarefa' : 'Concluir tarefa'}
          className={styles.checkbox}
        />
        <div className={styles.info}>
          <span className={styles.titulo}>{task.title}</span>
          <div className={styles.meta}>
            <PriorityBadge priority={task.priority} />
            {task.term ? (
              <span className={`${styles.prazo} ${atrasada ? styles.prazoAtrasado : ''}`}>
                {atrasada ? (
                  <AlertTriangle size={14} aria-hidden="true" />
                ) : (
                  <Calendar size={14} aria-hidden="true" />
                )}
                {formatTerm(task.term)}
              </span>
            ) : null}
          </div>
        </div>
        <div className={styles.acoes}>
          <Button variant="ghost" size="sm" onClick={() => setEditando(true)} aria-label="Editar tarefa">
            <Pencil size={16} aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmandoExclusao(true)}
            aria-label="Excluir tarefa"
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
      {erro ? <p role="alert" className={styles.erro}>{erro}</p> : null}
      <Modal open={editando} onClose={() => setEditando(false)} title="Editar tarefa">
        <TaskForm
          taskBeingEdited={task}
          onSave={() => {
            setEditando(false)
            onAlterada()
          }}
          onCancel={() => setEditando(false)}
        />
      </Modal>
      <Modal open={confirmandoExclusao} onClose={() => setConfirmandoExclusao(false)} title="Excluir tarefa">
        <p className={styles.confirmacaoTexto}>
          Tem certeza que deseja excluir <strong>{task.title}</strong>? Essa ação não pode ser desfeita.
        </p>
        <div className={styles.confirmacaoAcoes}>
          <Button variant="ghost" onClick={() => setConfirmandoExclusao(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={aoConfirmarExclusao} disabled={excluindo}>
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}

export { TaskCard }
