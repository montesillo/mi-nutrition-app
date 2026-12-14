import './MetricsHistory.css';

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  const localDate = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(localDate);
}

function MetricsHistory(props) {
  const { metrics } = props;

  const sortedMetrics = [...metrics].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <section className="metrics-history">
      <header className="metrics-history__header">
        <div>
          <h2 className="metrics-history__title">Historial de registros</h2>
          <p className="metrics-history__subtitle">
            Ordenado del más reciente al más antiguo.
          </p>
        </div>
        <span className="metrics-history__count">
          {sortedMetrics.length}{' '}
          {sortedMetrics.length === 1 ? 'registro' : 'registros'}
        </span>
      </header>

      {sortedMetrics.length === 0 ? (
        <p className="metrics-history__empty">
          Aún no tienes mediciones registradas.
        </p>
      ) : (
        <ul className="metrics-history__list">
          {sortedMetrics.map((item) => (
            <li key={item.id} className="metrics-history__item">
              <div className="metrics-history__date">
                {formatDate(item.date)}
              </div>

              <dl className="metrics-history__values">
                <div className="metrics-history__stat">
                  <dt>Peso</dt>
                  <dd>
                    {item.weight} <span>kg</span>
                  </dd>
                </div>
                <div className="metrics-history__stat">
                  <dt>Talla</dt>
                  <dd>
                    {item.height} <span>cm</span>
                  </dd>
                </div>
                <div className="metrics-history__stat">
                  <dt>Grasa</dt>
                  <dd>
                    {item.bodyFat} <span>%</span>
                  </dd>
                </div>
                <div className="metrics-history__stat">
                  <dt>Músculo</dt>
                  <dd>
                    {item.muscleMass} <span>kg</span>
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MetricsHistory;
