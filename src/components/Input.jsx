import './Input.css';

export default function Input({
  type = 'text',
  placeholder = '',
  value = '',
  onChange = () => {},
  label = '',
  error = '',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <input
        className={`input-field ${error ? 'error' : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
