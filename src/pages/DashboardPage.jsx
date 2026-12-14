import useMetrics from '../hooks/useMetrics';
import MetricsChart from '../features/metrics/components/MetricsChart';
import MetricsForm from '../features/metrics/components/MetricsForm';
import MetricsHistory from '../features/metrics/components/MetricsHistory';
import './DashboardPage.css';

function DashboardPage() {
  const { metrics, addMetric } = useMetrics();

  return (
    <main className="dashboard-page">
      <header className="dashboard-page__header">
        <h1 className="dashboard-page__title">Seguimiento corporal</h1>
        <p className="dashboard-page__subtitle">
          Registra y consulta la evolución de tu talla, peso, grasa corporal y
          masa muscular.
        </p>
      </header>

      <div className="dashboard-page__chart">
        <MetricsChart metrics={metrics} />
      </div>

      <div className="dashboard-page__content">
        <div className="dashboard-page__form-column">
          <MetricsForm onSubmitMetric={addMetric} />
        </div>
        <div className="dashboard-page__history-column">
          <MetricsHistory metrics={metrics} />
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;
