import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react"
import type { ToastType } from "../../types"

export interface ToastProviderProps {
  children: ReactNode
}

export function useToastProvider() {
  const [message, setMessage] = useState('')
  const [type, setType] = useState<ToastType>('success')
  const [isVisible, setIsVisible] = useState(false)

  // A função que o Mediator/Cliente chama para notificar
  const notify = useCallback((message: string, type: ToastType = 'success') => {
    setMessage(message)
    setType(type)
    setIsVisible(true)
  }, [])

  const contextValue = useMemo(() => ({ notify }), [notify])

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

  return {
    message,
    type,
    isVisible,
    contextValue,
    handleClose,
  }
}
