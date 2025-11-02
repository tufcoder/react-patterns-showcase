import type { ChangeEvent, ReactNode, Ref } from "react"

// Tipagem para os Colleague (Componentes que não precisam saber de muita coisa)
export interface InputProps {
  value: number | string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  // O Decorator pode adicionar refs, então tornamos o ref opcional
  ref?: Ref<HTMLInputElement>
}

export interface ButtonProps {
  isDisabled: boolean
  onClick: () => void
  children: ReactNode
}

export type ToastType = 'success' | 'error'

export interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
  type: ToastType
}

// Tipagem para o Contexto do Toast (O Assunto)
export interface ToastContextType {
  // A função que o cliente (Mediator) irá chamar
  notify: (message: string, type?: ToastType) => void
}
