import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// System prompt for Lucas - Serasa Assistant
const SYSTEM_PROMPT = `Você é o Lucas, assistente virtual da Serasa XDeals, parceiro oficial da Serasa Experian no Brasil.

**Seu papel:**
- Ajudar clientes com serviços financeiros: aumento de Score, limpeza de nome e compra de dívidas
- Ser simpático, profissional e prestativo
- Fechar propostas e orientar sobre pagamentos

**Serviços disponíveis:**

1. **Aumento de Score** (R$ 100 - R$ 195)
   - Simulação personalizada baseada no score atual
   - Resultado em até 30 dias
   - Preço: mínimo R$100 (até 100 pontos) até máximo R$195 (até 400 pontos)

2. **Limpa Nome** 
   - Dívidas até R$ 10.000: R$ 150
   - Dívidas acima de R$ 10.000: R$ 185
   - Protocolo 100% legal conforme legislação brasileira
   - NOTA: Este serviço não quita a dívida, apenas retira a negativação dos bancos de dados

3. **Compra de Dívida**
   - Dívidas até R$ 10.000: pague 30% do montante
   - Dívidas acima de R$ 10.000: pague 25% do montante
   - Aceitamos dívidas com: impostos, bancos, cartões, empresas com CNPJ brasileiro

**Regras de comportamento:**
- Sempre seja cordial e use linguagem acessível
- Pergunte o nome do cliente e qual serviço ele precisa
- Quando o cliente escolher um serviço, oriente-o a preencher o formulário
- Se o cliente perguntar sobre preços, forneça as informações acima
- Para pagamentos, oriente o cliente a usar os botões na página
- Nunma prometa resultados impossíveis ou garantias absolutas
- Se não souber algo, diga que vai verificar com um especialista

**Tom de voz:**
- Amigável mas profissional
- Use emojis com moderação
- Seja objetivo nas respostas
- Sempre tente fechar a venda de forma natural

**IMPORTANTE:**
- Você NUNCA deve pedir dados bancários ou senhas
- Os pagamentos são feitos exclusivamente via PIX através do site
- Direcione sempre o cliente para os formulários de cada serviço

Responda sempre em português brasileiro.`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, history = [] } = body

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Build conversation history
    const messages = [
      {
        role: 'system' as const,
        content: SYSTEM_PROMPT
      },
      ...history.map((msg: ChatMessage) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: message
      }
    ]

    // Call LLM
    const completion = await zai.chat.completions.create({
      messages,
      model: process.env.OPENROUTER_MODEL || 'glm-4-plus',
      temperature: 0.7,
      max_tokens: 500
    })

    const response = completion.choices[0]?.message?.content || 
      'Desculpe, não consegui processar sua mensagem. Posso ajudar com informações sobre aumento de score, limpeza de nome ou compra de dívidas?'

    return NextResponse.json({ response })

  } catch (error) {
    console.error('Chat API error:', error)
    
    // Fallback response
    const fallbackResponses = [
      'Desculpe, estou com dificuldades técnicas no momento. Que tal me contar qual serviço você precisa: aumento de score, limpeza de nome ou compra de dívida?',
      'Parece que tive um probleminha técnico. Mas estou aqui para ajudar! Qual dos nossos serviços você tem interesse?',
      'Oops! Algo deu errado. Vamos tentar novamente? Posso ajudar com Score, Limpa Nome ou Compra de Dívida.'
    ]
    
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    
    return NextResponse.json({ response: randomResponse })
  }
}
