import { useState } from 'react';
import NumberInput from './components/NumberInput';
import Button from './components/Button';
import './App.css';

const initialMetrics = {
  peso: '72.5',
  talla: '175',
  grasa: '18.2',
  masaMuscular: '34.8',
};

function App() {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [savedMetrics, setSavedMetrics] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setMetrics((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedMetrics(metrics);
  }

  function handleReset() {
    setMetrics({
      peso: '',
      talla: '',
      grasa: '',
      masaMuscular: '',
    });
    setSavedMetrics(null);
  }

  return (
    <main className="app-demo">
      <section className="demo-card">
        <header className="demo-card__header">
          <h1 className="demo-card__title">Registro de métricas</h1>
          <p className="demo-card__subtitle">
            Vista rápida para probar <code>NumberInput</code> y{' '}
            <code>Button</code>.
          </p>
        </header>

        <form className="demo-form" onSubmit={handleSubmit}>
          <div className="demo-form__grid">
            <NumberInput
              label="Peso"
              name="peso"
              value={metrics.peso}
              onChange={handleChange}
              unit="kg"
              placeholder="70.0"
              min={0}
              step="0.1"
            />
            <NumberInput
              label="Talla"
              name="talla"
              value={metrics.talla}
              onChange={handleChange}
              unit="cm"
              placeholder="170"
              min={0}
              step="0.5"
            />
            <NumberInput
              label="Porcentaje de grasa"
              name="grasa"
              value={metrics.grasa}
              onChange={handleChange}
              unit="%"
              placeholder="18.0"
              min={0}
              max={100}
              step="0.1"
            />
            <NumberInput
              label="Masa muscular"
              name="masaMuscular"
              value={metrics.masaMuscular}
              onChange={handleChange}
              unit="kg"
              placeholder="35.0"
              min={0}
              step="0.1"
            />
          </div>

          <div className="demo-form__actions">
            <Button type="button" variant="secondary" onClick={handleReset}>
              Limpiar
            </Button>
            <Button type="submit" variant="primary">
              Guardar métricas
            </Button>
          </div>
        </form>

        {savedMetrics && (
          <div className="demo-result" role="status">
            <strong>Guardado:</strong> Peso {savedMetrics.peso || '-'} kg ·
            Talla {savedMetrics.talla || '-'} cm · Grasa{' '}
            {savedMetrics.grasa || '-'} % · Masa muscular{' '}
            {savedMetrics.masaMuscular || '-'} kg
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
