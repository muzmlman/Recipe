import './Button.css';

export default function Button({ 
  children, 
  variant = 'primary', 
  onClick,disabled = false,
  className = '',
  type = 'button',
  ...props 
}) {
  return (
    <button
      className={`btn btn-${variant} ${className} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
