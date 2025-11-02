import { createContext } from "react";
import type { ToastContextType } from "../../types";

// 1. Criação do Contexto (com valor padrão nulo, pois será fornecido pelo Provider)
export const ToastContext = createContext<ToastContextType | null>(null);
