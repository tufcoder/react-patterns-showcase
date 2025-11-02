import { PromotionConfig } from './components/promotion'
import { ToastProvider } from './context/ToastProvider'

export function App() {
  return (
    <ToastProvider> {/* 👈 O Observer (Assunto) envolve toda a aplicação */}
      <div
        style={{
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <h1>React Patterns Showcase</h1>
        <p>✅ **Fase 2:** Implementação dos padrões Mediator e Observer.</p>
        <PromotionConfig />
      </div>
    </ToastProvider>
  )
}
