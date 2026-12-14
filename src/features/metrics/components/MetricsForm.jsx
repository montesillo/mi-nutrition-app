import { useState } from 'react';
import NumberInput from '../../../components/NumberInput';
import Button from '../../../components/Button';
import './MetricsForm.css';

const EMPTY_FORM = {
  weight: '',
  height: '',
  bodyFat: '',
  muscleMass: '',
};

function MetricsForm(props) {
  const { onSubmitMetric } = props;

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: '',
      }));
    }
  }

  function validateForm() {
    const nextErrors = {};

    if (formValues.weight === '' || Number(formValues.weight) <= 0) {
      nextErrors.weight = 'Ingresa un peso válido';
    }
    if (formValues.height === '' || Number(formValues.height) <= 0) {
      nextErrors.height = 'Ingresa una talla válida';
    }
    if (
      formValues.bodyFat === '' ||
      Number(formValues.bodyFat) < 0 ||
      Number(formValues.bodyFat) > 100
    ) {
      nextErrors.bodyFat = 'Ingresa un porcentaje entre 0 y 100';
    }
    if (formValues.muscleMass === '' || Number(formValues.muscleMass) <= 0) {
      nextErrors.muscleMass = 'Ingresa una masa muscular válida';
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (onSubmitMetric) {
      onSubmitMetric({
        weight: Number(formValues.weight),
        height: Number(formValues.height),
        bodyFat: Number(formValues.bodyFat),
        muscleMass: Number(formValues.muscleMass),
      });
    }

    setFormValues(EMPTY_FORM);
    setErrors({});
  }

  function handleReset() {
    setFormValues(EMPTY_FORM);
    setErrors({});
  }

  return (
    <section className="metrics-form-card">
      <header className="metrics-form-card__header">
        <h2 className="metrics-form-card__title">Nuevo registro</h2>
        <p className="metrics-form-card__subtitle">
          Captura tus mediciones de hoy para actualizar tu historial.
        </p>
      </header>

      <form className="metrics-form" onSubmit={handleSubmit} noValidate>
        <div className="metrics-form__grid">
          <NumberInput
            label="Peso"
            name="weight"
            value={formValues.weight}
            onChange={handleChange}
            unit="kg"
            placeholder="72.0"
            min={0}
            step="0.1"
            error={errors.weight}
          />
          <NumberInput
            label="Talla"
            name="height"
            value={formValues.height}
            onChange={handleChange}
            unit="cm"
            placeholder="175"
            min={0}
            step="0.5"
            error={errors.height}
          />
          <NumberInput
            label="Porcentaje de grasa"
            name="bodyFat"
            value={formValues.bodyFat}
            onChange={handleChange}
            unit="%"
            placeholder="18.0"
            min={0}
            max={100}
            step="0.1"
            error={errors.bodyFat}
          />
          <NumberInput
            label="Masa muscular"
            name="muscleMass"
            value={formValues.muscleMass}
            onChange={handleChange}
            unit="kg"
            placeholder="35.0"
            min={0}
            step="0.1"
            error={errors.muscleMass}
          />
        </div>

        <div className="metrics-form__actions">
          <Button type="button" variant="secondary" onClick={handleReset}>
            Limpiar
          </Button>
          <Button type="submit" variant="primary">
            Guardar métricas
          </Button>
        </div>
      </form>
    </section>
  );
}

export default MetricsForm;
