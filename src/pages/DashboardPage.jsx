import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  PartyPopper,
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { PageStateBoundary } from '../components/PageStateBoundary';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatCard } from '../components/StatCard';
import { useAuth } from '../context/useAuth';
import { useTasks } from '../hooks/useTasks';
import { useSummary } from '../hooks/useSummary';
import { isLate, formatTerm } from '../utils/task';

import styles from '../styles/pages/DashboardPage.module.css';

const MAX_NEXT = 5;

function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const summary = useSummary();

  const nextTasks = useTasks({
    status: 'pending',
    sortBy: 'term',
    limit: MAX_NEXT,
  });

  const loading = summary.loading || nextTasks.loading;
  const error = summary.error || nextTasks.error;

  function reload() {
    summary.reload();
    nextTasks.reload();
  }

  const firstName = user?.name?.split(' ')[0] ?? '';

  const statistics = summary.datas ?? {
    total: 0,
    pending: 0,
    completed: 0,
    overdue: 0,
  };

  const upcomingTasks = nextTasks.datas ?? [];

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>Olá, {firstName}</h1>
        <p className={styles.subtitle}>
          Aqui está um resumo das suas tarefas.
        </p>
      </div>

      <PageStateBoundary
        loading={loading}
        error={error}
        reload={reload}
        loadingMessage="Carregando seu painel..."
      >
        <div className={styles.stats}>
          <StatCard
            icon={ClipboardList}
            label="Total"
            value={statistics.total}
          />

          <StatCard
            icon={Clock}
            label="Pendentes"
            value={statistics.pending}
            tone="primary"
          />

          <StatCard
            icon={CheckCircle2}
            label="Concluídas"
            value={statistics.completed}
            tone="success"
          />

          <StatCard
            icon={AlertTriangle}
            label="Atrasadas"
            value={statistics.overdue}
            tone="danger"
          />
        </div>

        <Card className={styles.upcomingCard}>
          <div className={styles.upcomingHeader}>
            <h2 className={styles.upcomingTitle}>Próximas tarefas</h2>

            <Link to="/tasks" className={styles.seeAll}>
              Ver Todas →
            </Link>
          </div>

          {upcomingTasks.length > 0 ? (
            <ul className={styles.upcomingList}>
              {upcomingTasks.map((task) => (
                <li key={task.id} className={styles.upcomingItem}>
                  <PriorityBadge priority={task.priority} />

                  <span className={styles.upcomingTitle}>
                    {task.title}
                  </span>

                  {task.term ? (
                    <span
                      className={`${styles.upcomingTerm} ${
                        isLate(task)
                          ? styles.upcomigTermOverdue
                          : ''
                      }`}
                    >
                      {isLate(task) ? (
                        <AlertTriangle size={14} aria-hidden="true" />
                      ) : (
                        <Calendar size={14} aria-hidden="true" />
                      )}

                      {formatTerm(task.term)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : statistics.total === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="Você ainda não tem tarefas"
              description="Crie a primeira para começar a organizar seu dia."
              actionLabel="Criar tarefa"
              onAction={() => navigate('/tasks')}
              titleAs="h3"
            />
          ) : (
            <EmptyState
              icon={PartyPopper}
              title="Tudo em dia!"
              description="Nenhuma tarefa pendente no momento."
              titleAs="h3"
            />
          )}
        </Card>
      </PageStateBoundary>
    </div>
  );
}

export { DashboardPage };