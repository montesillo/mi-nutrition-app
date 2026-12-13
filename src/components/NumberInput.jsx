import { useId } from 'react';
import './NumberInput.css';

function NumberInput(props) {
  const {
    id,
    label,
    name,
    value,
    onChange,
    unit,
    placeholder = '0',
    min,
    max,
    step = 'any',
    disabled = false,
    error,
  } = props;

  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`number-input ${error ? 'number-input--error' : ''}`}>
      {label && (
        <label className="number-input__label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <div className="number-input__control">
        <input
          id={inputId}
          name={name}
          type="number"
          className="number-input__field"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
        />
        {unit && <span className="number-input__unit">{unit}</span>}
      </div>

      {error && <span className="number-input__error">{error}</span>}
    </div>
  );
}

export default NumberInput;
