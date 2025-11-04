import { usePromotionConfig } from "../../hooks/usePromotionConfig";
import { ExpirationDateInput, DiscountInput, SaveButton } from "../colleagues";

export function PromotionConfig() {
  const {
    discount,
    setDiscount,
    expirationDate,
    setExpirationDate,
    isFormValid,
    handleSave,
  } = usePromotionConfig()

  return (
    <div style={{
      margin: '20px',
      border: '1px solid #000',
      padding: '20px',
    }}>
      <h2>🔥 Fase 3: Decorador e Adapter (Arquitetura Completa)</h2>
      <p>O formulário carrega dados via **Adapter** e usa Inputs **Decorados**.</p>
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '15px',
      }}>
        {/* 🎁 O Mediator use o Colleague Decorado sem saber da Decoração */}
        <DiscountInput
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          tooltipText="O desconto deve ser entre 1% e 99%." // Prop do Decorator
        />
        <ExpirationDateInput
          value={expirationDate}
          onChange={(e) => setExpirationDate(e.target.value)}
          tooltipText="Defina uma data futura para a promoção." // Prop do Decorator
        />
      </div>
      <SaveButton
        isDisabled={!isFormValid}
        onClick={handleSave}
      >
        Salvar Promoção
      </SaveButton>
    </div>
  )
}
