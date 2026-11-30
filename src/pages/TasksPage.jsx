import { useState } from 'react'
import { Card } from '../components/Card'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/TasksPage.module.css'
const FILTROS_INICIAIS = { search: '', status: 'all', priority: 'all', sortBy: 'recent' }
function TasksPage() {
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const { datas: tasks, loading, error, reload } = useTasks(filtros)
  function aoMudarFiltros(patch) {
    setFiltros((atual) => ({ ...atual, ...patch }))
  }
  const temFiltroAtivo =
    filtros.search.trim().length >= 3 || filtros.status !== 'all' || filtros.priority !== 'all'
  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Organize suas tarefas</h1>
        <p className={styles.subtitulo}>Mantenha sua produtividade em dia</p>
      </div>

      <Card className={styles.card}>
        <TaskForm uponSave={reload} />
      </Card>

      <Card className={styles.card}>
        <TaskFilters filters={filtros} onChangeFilters={aoMudarFiltros} />
      </Card>
      <PageStateBoundary
        loading={loading}
        error={error}
        reload={reload}
        mensagemCarregando="Carregando tarefas..."
      >
        <TaskList tasks={tasks ?? []} temFiltroAtivo={temFiltroAtivo} onAlterada={reload} />
      </PageStateBoundary>
    </div>
  )
}
export { TasksPage }
