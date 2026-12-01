
import { useState } from "react";
import { Card } from "../components/Card";
import { PageStateBoundary } from "../components/PageStateBoundary";
import { TaskFilters } from "../components/TaskFilters";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { useTasks } from "../hooks/useTasks";
import { Button } from "../components/Button";
import styles from "../styles/pages/TasksPage.module.css";

const INITIAL_FILTERS = {
  search: "",
  status: "all",
  priority: "all",
  sortBy: "recent",
};

const PAGE_SIZE = 20;

function TasksPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const {
    datas: tasks,
    loading,
    error,
    reload,
    total,
  } = useTasks({ ...filters, limit });

  function handleFilterChange(patch) {
    setFilters((current) => ({ ...current, ...patch }));
    setLimit(PAGE_SIZE);
  }

  const hasActiveFilter =
    filters.search.trim().length >= 3 ||
    filters.status !== "all" ||
    filters.priority !== "all";

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Organize suas tarefas</h1>
        <p className={styles.subtitulo}>Mantenha sua produtividade em dia</p>
      </div>

      <Card className={styles.card}>
        <TaskForm onSave={reload} />
      </Card>

      <Card className={styles.card}>
        <TaskFilters
          filters={filters}
          onChangeFilters={handleFilterChange}
        />
      </Card>

      <PageStateBoundary
        loading={loading}
        error={error}
        reload={reload}
        mensagemCarregando="Carregando tarefas..."
      >
        <TaskList
          tasks={tasks ?? []}
          temFiltroAtivo={hasActiveFilter}
          onAlterada={reload}
        />

        {tasks?.length > 0 ? (
          <div className={styles.paginacao}>
            <span>
              Mostrando {tasks.length} de {total} tarefas
            </span>

            {tasks.length < total ? (
              <Button
                variant="ghost"
                onClick={() =>
                  setLimit((current) => current + PAGE_SIZE)
                }
              >
                Carregar mais
              </Button>
            ) : null}
          </div>
        ) : null}
      </PageStateBoundary>
    </div>
  );
}

export { TasksPage };
