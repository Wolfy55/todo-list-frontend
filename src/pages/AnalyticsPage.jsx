
import { CalendarCheck, Flame, Percent, Timer } from "lucide-react";
import { Card } from "../components/Card";
import { PageStateBoundary } from "../components/PageStateBoundary";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatCard } from "../components/StatCard";
import { useAnalytics } from "../Hooks/useAnalytics";
import styles from "../styles/pages/AnalyticsPage.module.css";

const DAYS_WINDOW = 7;
const PRIORITY_ORDER = ["urgent", "high", "medium", "low"];

const FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  timeZone: "UTC",
});

function AnalyticsPage() {
  const {
    datas: analyticsData,
    loading,
    error,
    reload,
  } = useAnalytics(DAYS_WINDOW);

  const completedByDay = (
    analyticsData?.completedPerDay ?? []
  ).map(({ day, quantity }) => ({
    day,
    label: FORMATTER.format(new Date(`${day}T12:00:00Z`)),
    quantity,
  }));

  const maxByDay = Math.max(
    1,
    ...completedByDay.map((day) => day.quantity)
  );

  const pendingByPriority = PRIORITY_ORDER.map((priority) => ({
    priority,
    quantity: analyticsData?.pendingPerPriority?.[priority] ?? 0,
  }));

  const maxByPriority = Math.max(
    1,
    ...pendingByPriority.map((item) => item.quantity)
  );

  const averageCompletionTime = analyticsData?.averageCompletionDays;
  const onTimePercentage = analyticsData?.onTimePercentage;

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Analytics</h1>
        <p className={styles.subtitulo}>
          Sua produtividade em números.
        </p>
      </div>

      <PageStateBoundary
        loading={loading}
        error={error}
        reload={reload}
        loadingMessage="Calculando suas estatísticas..."
      >
        <div className={styles.stats}>
          <StatCard
            icon={Percent}
            label="Taxa de conclusão"
            value={`${analyticsData?.completionRate ?? 0}%`}
            tone="primary"
          />

          <StatCard
            icon={Flame}
            label="Concluídas em 7 dias"
            value={analyticsData?.completedInWindow ?? 0}
            tone="success"
          />

          <StatCard
            icon={Timer}
            label="Tempo médio para concluir"
            value={
              averageCompletionTime == null
                ? "—"
                : `${averageCompletionTime.toLocaleString("pt-BR")} dias`
            }
          />

          <StatCard
            icon={CalendarCheck}
            label="Concluídas no prazo"
            value={
              onTimePercentage == null
                ? "—"
                : `${onTimePercentage}%`
            }
            tone="primary"
          />
        </div>

        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>
            Concluídas por dia
          </h2>

          <div
            className={styles.grafico}
            role="img"
            aria-label="Gráfico de tarefas concluídas nos últimos 7 dias"
          >
            {completedByDay.map((day) => (
              <div key={day.day} className={styles.coluna}>
                <span className={styles.colunaValor}>
                  {day.quantity > 0 ? day.quantity : ""}
                </span>

                <div
                  className={styles.barra}
                  style={{
                    height: `${(day.quantity / maxByDay) * 100}%`,
                  }}
                />

                <span className={styles.colunaLabel}>
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>
            Pendentes por prioridade
          </h2>

          <div className={styles.linhasPrioridade}>
            {pendingByPriority.map(({ priority, quantity }) => (
              <div key={priority} className={styles.linhaPrioridade}>
                <PriorityBadge priority={priority} />

                <div className={styles.trilha}>
                  <div
                    className={styles.trilhaBarra}
                    style={{
                      width: `${(quantity / maxByPriority) * 100}%`,
                    }}
                  />
                </div>

                <span className={styles.linhaQuantidade}>
                  {quantity}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </PageStateBoundary>
    </div>
  );
}

export { AnalyticsPage };
