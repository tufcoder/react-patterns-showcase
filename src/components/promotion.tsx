import { useEffect, useState } from "react";
import { ExpirationDateInput, DiscountInput, SaveButton } from "./colleagues";
import { Toast } from "./toast";
import type { ToastType } from "../types";

export function PromotionConfig() {
  // Dados dos Colleagues
  const [discount, setDiscount] = useState(0)
  const [expirationDate, setExpirationDate] = useState('')

  // 💥 RESPONSABILIDADE MÚLTIPLA 1: Lógica de Validação
  const [isFormValid, setIsFormValid] = useState(false)

  // 💥 RESPONSABILIDADE MÚLTIPLA 2: Lógica de Notificação
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<ToastType>('success')

  // Lógica de Coordenação (Toda concentrada no Pai)
  useEffect(() => {
    const isValidDiscount = discount > 0 && discount < 100
    const isValidExpirationDate = new Date(expirationDate) > new Date()

    // O Pai decide o estado 'disabled' do Botão
    const isValid = isValidDiscount && isValidExpirationDate
    setIsFormValid(isValid)
  }, [discount, expirationDate])

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false)
      }, 3000);
      return () => clearTimeout(timer)
    }
  }, [showToast])

  function handleSave() {
    if (!isFormValid) {
      setToastMessage('Erro: Verifique o desconto ou a data.')
      setToastType('error')
      setShowToast(true)
      return
    }

    // Simulação de envio
    console.log(`[ALTO ACOPLAMENTO] Enviando: ${discount} até ${expirationDate}`)

    // O Pai gerencia o feedback global LOCALMENTE
    setToastMessage(`Promoção de ${discount}% salva com sucesso!`)
    setToastType('success')
    setShowToast(true)
  }

  function handleCloseToast() {
    setShowToast(false)
  }

  return (
    <div style={{
      margin: '20px',
      border: '1px solid #ccc',
      padding: '20px',
    }}>
      <h2>Fase 1: Alto Acoplamento e Responsabilidades Múltiplas</h2>
      <p>🚨 O componente pai (este) gerencia: Dados, Validação e Notificação.</p>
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
      {/* 💥 ACOPLAMENTO 2: Toast renderizado localmente */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={handleCloseToast}
        type={toastType}
      />
    </div>
  )
}
