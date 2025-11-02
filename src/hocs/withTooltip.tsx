import { useState, type ComponentType } from "react";

// 1. Função HOC: Usa a sintaxe Function Declaration
// A tipagem Genérica (<P extends object>) é necessária para capturar as props do componente envolvido
export function withTooltip<P extends object>(
  // Define que o argumento é um Componente React que aceita props P
  WrappedComponent: ComponentType<P>
) {
  // 2. O Componente Retornado (O Decorator)
  // Ele recebe as props do componente original (P) MAIS a nova prop 'tooltipText'
  function DecoredComponent(props: P & { tooltipText: string }) {
    // Desestrutura a nova prop e o resto das props originais
    const { tooltipText, ...restProps } = props
    const [isVisible, setIsVisible] = useState(false)

    return (
      <div
        style={{ position: 'relative', display: 'inline-block' }}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {/* 🔄 Chama o componente original, garantindo que as props restantes sejam passadas */}
        <WrappedComponent {...(restProps as P)} />

        {/* 🎁 Lógica Adicional (A Decoração) */}
        {isVisible && (
          <div
            style={{
              position: 'absolute',
              bottom: '100%',
              left: '50%',
              marginBottom: '5px',
              borderRadius: '4px',
              padding: '5px 8px',
              color: 'white',
              whiteSpace: 'nowrap',
              backgroundColor: '#333',
              transform: 'translateX(-50%)',
              zIndex: 999,
            }}
          >
            {tooltipText}
          </div>
        )}
      </div>
    );
  }

  // Nomeia o componente retornado para facilitar o Debug no React DevTools
  DecoredComponent.displayName = `withTooltip(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  // Retorna o Decorator
  return DecoredComponent
}
