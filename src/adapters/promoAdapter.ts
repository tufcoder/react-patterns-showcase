import { fetchExternalPromoData } from "../services/api"

// Interface COMPATÍVEL (Target Interface - O que a UI espera)
export interface InternalPromoData {
  id: number
  discountPercentage: number
  validUntil: string
}

// O Adapter: Função que traduz o Adaptee para o Target
export const getAdaptedPromoData = (): InternalPromoData => {
  const externalData = fetchExternalPromoData() // 1. Pega o Adaptee

  // 2. Lógica de Tradução (Adapter)
  return {
    // Traduzindo 'promo_id' ('P-9876') para um ID numérico simples (9876)
    id: Number(externalData.promo_id.split('-')[1]),

    // Traduzindo 'discount_rate_cents' (2500) para 'discountPercentage' (25)
    discountPercentage: externalData.discount_rate_cents / 100,

    // Traduzindo 'valid_until_iso' (ISO) para 'validUntil' (Date/String)
    validUntil: externalData.valid_until_iso
  }
}
