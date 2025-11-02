import { ToastProvider } from './context/Toast/Provider'
import { PromotionConfig } from './components/promotion'

export function App() {
  return (
    <ToastProvider> {/* 👈 O Observer (Assunto) envolve toda a aplicação */}
      <div
        style={{
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <h1>React Patterns Showcase</h1>
        <PromotionConfig />
      </div>
    </ToastProvider>
  )
}
