// Interface INCOMPATÍVEL (Adaptee Interface)
interface ExternalProductData {
  promo_id: string // Exemplo de ID ruim
  discount_rate_cents: number // Valor em centavos
  valid_until_iso: string // Data no formato ISO
}

// Simulação da chamada de API (Adaptee)
export const fetchExternalPromoData = (): ExternalProductData => {
  return {
    promo_id: 'P-9876',
    discount_rate_cents: 2500, // 25.00%
    valid_until_iso: '2026-12-31'
  }
}
