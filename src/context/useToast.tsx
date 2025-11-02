import { useContext } from "react";
import type { ToastContextType } from "../types";
import { ToastContext } from "./ToastContext";

// Hook para consumo (O 'useToast' será o ponto de entrada do Mediator)
export function useToast(): ToastContextType {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }

  return context;
}
