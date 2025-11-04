import { useContext } from "react"
import { ToastContext } from "../context/Toast"
import type { ToastContextType } from "../types"

// Hook para consumo (O 'useToast' será o ponto de entrada do Mediator)
export function useToast(): ToastContextType {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  return context
}
