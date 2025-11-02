import { useState, useEffect } from "react"
import { getAdaptedPromoData } from "../../adapters/promoAdapter"
import { useToast } from "../../context/Toast/useToast"

export function usePromotionConfig() {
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

  return {
    discount,
    expirationDate,
    setDiscount,
    setExpirationDate,
    isFormValid,
    handleSave,
  }
}
