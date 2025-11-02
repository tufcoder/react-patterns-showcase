import { ToastContext } from ".";
import { useToastProvider, type ToastProviderProps } from "./useToastProvider";
import { Toast } from "../../components/toast";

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
