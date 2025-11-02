import type { ButtonProps, InputProps } from "../types";

export function DiscountInput({
  value,
  onChange,
  placeholder = 'Desconto (%)'
}: InputProps) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      min={0}
      max={100}
      style={{
        border: '1px solid #ccc',
        borderRadius: '4px',
        padding: '8px',
      }}
    />
  )
}

export function ExpirationDateInput({
  value,
  onChange,
  placeholder = 'Data de Validade'
}: InputProps) {
  return (
    <input
      type="date"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        marginLeft: '10px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        padding: '8px',
      }}
    />
  )
}

export function SaveButton({
  isDisabled,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      style={{
        border: 'none',
        borderRadius: '4px',
        padding: '10px 15px',
        color: 'white',
        backgroundColor: isDisabled ? '#6c757d' : '#007bff',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.3s',
      }}
    >
      {children}
    </button>
  )
}
