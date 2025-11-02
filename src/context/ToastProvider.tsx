import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Toast } from "../components/toast";
import { ToastContext } from "./ToastContext";
import type { ToastType } from "../types";

interface ToastProviderProps {
  children: ReactNode
}

// 2. O Assunto: ToastProvider
export function ToastProvider({ children }: ToastProviderProps) {
  const [message, setMessage] = useState('')
  const [type, setType] = useState<ToastType>('success')
  const [isVisible, setIsVisible] = useState(false)

  // A função que o Mediator/Cliente chama para notificar
  const notify = useCallback((message: string, type: ToastType = 'success') => {
    setMessage(message)
    setType(type)
    setIsVisible(true)
  }, [])

  function handleClose() {
    setIsVisible(false)
  }

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsVisible(false)
      }, 3000);

      return () => clearTimeout(timer)
    }
  }, [isVisible])

  const contextValue = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {/* 3. O Observador (Toast) é renderizado aqui, globalmente */}
      <Toast
        message={message}
        isVisible={isVisible}
        onClose={handleClose}
        type={type}
      />
    </ToastContext.Provider>
  )
}
