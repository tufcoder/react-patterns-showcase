# 🚀 React Design Patterns Showcase: Evolução Arquitetural com TypeScript

Este projeto é uma demonstração prática da evolução arquitetural de uma aplicação React, utilizando quatro Padrões de Projeto (GoF) essenciais para promover **baixo acoplamento**, **escalabilidade** e **separação de responsabilidades**.

O cenário é um **Painel de Configuração de Promoções** que, inicialmente, sofre com problemas de complexidade e rigidez. O projeto é dividido em três fases que mostram a refatoração progressiva, transformando um código acoplado em uma arquitetura modular e robusta.

## Padrões Aplicados e Seus Papéis ✨

| Padrão | Categoria | Objetivo no Projeto | Arquivos Chave |
| :--- | :--- | :--- | :--- |
| **Mediator (Mediador)** | Comportamental | Centraliza a lógica de **validação e coordenação** entre os campos do formulário (ex: desabilitar o botão). | `src/components/promotion` (Fase 2) |
| **Observer (Observador)** | Comportamental | Cria um serviço **global e desacoplado** de notificações (Toast) para comunicação **Um-para-Muitos**. | `src/context/Toast` (Fase 2) |
| **Decorator (Decorador)** | Estrutural | Adiciona funcionalidades (ex: Tooltip) a Inputs existentes **sem modificar o código base** do componente (HOC). | `src/hocs/withTooltip.tsx` (Fase 3) |
| **Adapter (Adaptador)** | Estrutural | **Traduz** dados incompatíveis de uma API simulada para o formato esperado pela UI, protegendo o Frontend. | `src/adapters/promoAdapter.ts` (Fase 3) |

---

## A Narrativa da Evolução (O Estudo de Caso) 📈

### 1. Fase 1: Alto Acoplamento e Responsabilidades Múltiplas (O Ponto de Partida)

**Status:** Código funcional, mas rígido (Alto Acoplamento).

**Problemas Expostos:**
1.  **Violação de Responsabilidade Única:** O componente `PromotionConfig` gerenciava os dados do formulário, toda a lógica de validação **E** o estado de exibição do Toast.
2.  **Acoplamento Rígido na UI:** O sistema de notificação (`Toast`) era importado e renderizado **localmente**. Isso impede que o Toast seja facilmente reutilizado por outros formulários na aplicação.

**Exemplo do Problema de Acoplamento (Antes):**

```typescript
// src/components/PromotionConfig.tsx (Fase 1)
// ❌ O Pai gerencia TUDO!
import Toast from './Toast'; // IMPORTAÇÃO DIRETA -> gera acoplamento

function PromotionConfig() {
    // ... useState para o formulário, validação, e o Toast
    
    // ...
    
    return (
        // ... Inputs e lógica acoplada ...
        <Toast isVisible={showToast} ... /> // Renderização local
    )
}
```

### 2. Fase 2: Implementação do Mediator e Observer

Branch: fase-2-mediator-observer

**Objetivo:** Desacoplar a Coordenação da Lógica (Mediator) e criar um canal de Comunicação Global (Observer).

| Padrão   | Solução |
|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Mediator | O PromotionConfig passa a ser o Mediador puro. Sua única responsabilidade é coordenar os inputs (Colleagues) e centralizar as regras de validação. |
| Observer | O ToastContext é criado. O ToastProvider é o Assunto que gerencia o estado da notificação no nível do App.tsx, e o PromotionConfig (Cliente) apenas chama useToast().notify(). |

**Benefício:** O PromotionConfig é mais limpo e não se preocupa mais com a lógica de tempo limite ou como a notificação é renderizada. O sistema de notificação é global e único.

#### Exemplo da Solução (Depois):

```typescript
// src/components/PromotionConfig.tsx (Fase 2 - O MEDIATOR)
import { useToast } from '../context/Toast/useToast'; // ✅ Acessa o serviço Observer
// ...

// Aqui o código foi refatorado para usar um Custom Hook 'usePromotionConfig'
function usePromotionConfig() {
    const toast = useToast();
    // ... Lógica Pura de validação (Mediator)...

    const handleSave = () => {
        // 🎯 Uso desacoplado: O Mediator APENAS notifica o Observer.
        toast.notify("Promoção salva com sucesso!", 'success');
    }
    // ❌ O ToastContainer NÃO está mais aqui!
}
```

### 3. Fase 3: Decorator e Adapter (Estrutura e Flexibilidade)

Branch: fase-3-decorator-adapter

**Objetivo:** Proteger a UI de dados incompatíveis e tornar os componentes extensíveis.

| Padrão    | Implementação                                                                          | Benefício                                                                                                                                            |
|-----------|------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
| Decorator | Foi criado o HOC withTooltip.tsx para envolver Inputs existentes.                                                  | Adiciona o Tooltip (funcionalidade extra) ao ExpirationDateInput sem alterar seu código-fonte base, demonstrando o princípio da extensão sem modificação.  |
| Adapter   | O promoAdapter.ts traduz campos como discount_rate_cents da API simulada para o formato que a UI espera (discountPercentage). | O Mediator carrega dados limpos (initialData.discountPercentage) e é isolado de qualquer alteração na API de origem, aumentando a resiliência do Frontend. |

### 4. REFATORAÇÃO DO CONTEXTO: Criado arquivos separados de contexto e custom hooks

Aqui foi feita uma pequena refatoração na pasta `src/context` onde foi adicionado a pasta `Toast` e dentro dela tudo relacionado ao contexto do Toast:

1. **ToastContext** -> exportado no `index.ts`
2. **ToastProvider** -> exportado no `Provider.tsx`
3. **useToast** -> custom hook do `ToastContext`
4. **useToastProvider** -> custom hook do `ToastProvider`

Meu lint estava com um warning que não era recomendado ter o context e o provider dentro do mesmo arquivo, então separei eles (e seus hooks customizados) em arquivos diferentes. Não acho que aumentou muito a complexidade mas qualquer feedback é válido.

## Como Executar

Para explorar o projeto e ver a evolução entre as fases:

1. Clone o repositório:

```bash
git clone [URL_DO_SEU_REPOSITÓRIO]
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm run dev
```

Para inspecionar o código de cada fase, use o Git (o código final da arquitetura está na branch `master` após o merge da Fase 3):

## Exemplo: Para ver o código da Fase 2

```bash
git checkout [HASH_DO_COMMIT_DA_FASE_2]
```
