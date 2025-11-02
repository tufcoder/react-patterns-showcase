import { useEffect, useState } from "react";
import { ExpirationDateInput, DiscountInput, SaveButton } from "./colleagues";
import { useToast } from "../context/useToast";
import { getAdaptedPromoData } from "../adapters/promoAdapter"; // NOVIDADE

export function PromotionConfig() {
  // Carrega dados iniciais usando o Adapter
  const initialData = getAdaptedPromoData()

  // Dados dos Colleagues (Agora carregados do Target/Adapter)
  const [discount, setDiscount] = useState(initialData.discountPercentage)
  const [expirationDate, setExpirationDate] = useState(initialData.validUntil)

  // Acessa o serviço de Notificação (O Observer)
  const toast = useToast()

  // LÓGICA DO MEDIATOR: Coordenação e Validação (AGORA ÚNICA RESPONSABILIDADE)
  const [isFormValid, setIsFormValid] = useState(false)

  function handleSave() {
    if (!isFormValid) {
      // O Mediator usa o Observer e é DEACOPLADO de como o Toast aparece
      toast.notify('Erro: Verifique o desconto ou a data.', 'error')
      return
    }

    // Simulação de envio
    console.log(`[MEDIATOR] Enviando: ${discount}% até ${expirationDate}`)

    // O Mediator use o Observer e é DEACOPLADO
    toast.notify(`Promoção de ${discount}% salva com sucesso!`, 'success')
  }

  useEffect(() => {
    const isValidDiscount = discount > 0 && discount < 100
    const isValidExpirationDate = new Date(expirationDate) > new Date()

    // O Mediator coordena a lógica
    setIsFormValid(isValidDiscount && isValidExpirationDate)
  }, [discount, expirationDate])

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
