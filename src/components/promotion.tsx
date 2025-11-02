import { useEffect, useState } from "react";
import { ExpirationDateInput, DiscountInput, SaveButton } from "./colleagues";
// ⚠️ NÃO PRECISA MAIS DE: import { Toast } from "./toast";
import { useToast } from "../context/useToast";

export function PromotionConfig() {
  // Dados dos Colleagues
  const [discount, setDiscount] = useState(0)
  const [expirationDate, setExpirationDate] = useState('')

  // Acessa o serviço de Notificação (O Observer)
  const toast = useToast()

  // LÓGICA DO MEDIATOR: Coordenação e Validação (AGORA ÚNICA RESPONSABILIDADE)
  const [isFormValid, setIsFormValid] = useState(false)

  useEffect(() => {
    const isValidDiscount = discount > 0 && discount < 100
    const isValidExpirationDate = new Date(expirationDate) > new Date()

    // O Mediator coordena a lógica
    setIsFormValid(isValidDiscount && isValidExpirationDate)
  }, [discount, expirationDate])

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

  return (
    <div style={{
      margin: '20px',
      border: '1px solid #28a745',
      padding: '20px',
    }}>
      <h2>✅ Fase 2: Padrões Mediator e Observer</h2>
      <p>Este componente agora atua como **Mediator**, coordenando os inputs e usando o serviço de **Observer**.</p>
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '15px',
      }}>
        <DiscountInput
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
        />
        <ExpirationDateInput
          value={expirationDate}
          onChange={(e) => setExpirationDate(e.target.value)}
        />
      </div>
      <SaveButton
        isDisabled={!isFormValid}
        onClick={handleSave}
      >
        Salvar Promoção
      </SaveButton>
      {/* 🥳 O Toast NÃO ESTÁ MAIS AQUI! Ele é global. */}
    </div>
  )
}
