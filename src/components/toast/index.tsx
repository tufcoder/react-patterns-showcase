import type { ToastProps } from "../../types"

export function Toast({ message, isVisible, type, onClose }: ToastProps) {
  const bgColor = type === 'error' ? '#dc3545' : '#28a745'

  if (!isVisible) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        borderRadius: '5px',
        padding: '10px 15px',
        color: 'white',
        opacity: isVisible ? 1 : 0,
        backgroundColor: bgColor,
        transition: 'opacity 0.3s',
        zIndex: 1000,
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      {message}
      <button
        onClick={onClose}
        style={{
          marginLeft: '10px',
          border: 'none',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer',
          background: 'none',
        }}
      >
        &times;
      </button>
    </div>
  )
}
