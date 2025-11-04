import { ToastContext } from ".";
import { Toast } from "../../components/toast";
import { useToastProvider, type ToastProviderProps } from "../../hooks/useToastProvider";

// 2. O Assunto: ToastProvider
export function ToastProvider({ children }: ToastProviderProps) {
  const {
    message,
    type,
    isVisible,
    contextValue,
    handleClose,
  } = useToastProvider()

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {/* 3. O Observador (Toast) é renderizado aqui, globalmente */}
      <Toast
        message={message}
        type={type}
        isVisible={isVisible}
        onClose={handleClose}
      />
    </ToastContext.Provider>
  )
}
