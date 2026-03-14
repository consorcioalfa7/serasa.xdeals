# Serasa XDeals - Landing Page

Sistema de landing page para serviços financeiros Serasa com redirecionamento para pagamento PIX.

## 🚀 Tecnologias

- **Framework**: Next.js 16 com App Router
- **Linguagem**: TypeScript 5
- **Banco de Dados**: SQLite + Prisma ORM
- **UI**: Tailwind CSS + shadcn/ui
- **Pagamento**: Redirecionamento para pix.xdeals.online

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/
│   │   └── chat/route.ts            # Chatbot IA (Lucas)
│   ├── page.tsx                     # Página principal
│   ├── layout.tsx                   # Layout com SEO
│   └── globals.css                  # Estilos globais
├── components/ui/                   # Componentes shadcn/ui
├── hooks/                           # Hooks customizados
└── lib/
    ├── db.ts                        # Cliente Prisma
    └── utils.ts                     # Utilitários

prisma/
└── schema.prisma                    # Schema do banco de dados

db/
└── custom.db                        # Banco SQLite
```

## ⚙️ Configuração de Ambiente

### Arquivo `.env`

```env
# ===========================================
# BANCO DE DADOS
# ===========================================
DATABASE_URL=file:./db/custom.db

# ===========================================
# URL DO SITE
# ===========================================
NEXT_PUBLIC_SITE_URL=https://serasa.xdeals.online

# ===========================================
# OPENROUTER - Chatbot IA (Opcional)
# ===========================================
OPENROUTER_API_KEY=sk-or-sua_api_key
```

## 💰 Serviços e Preços

### 1. Aumento de Score
- **Preço**: R$ 75 a R$ 195 (baseado no score desejado)
- **Cálculo**:
  - Até 600 pontos: R$ 75 + (score/600) × 75
  - 600-900 pontos: R$ 150 + ((score-600)/300) × 45
  - Acima de 900: R$ 195

### 2. Limpa Nome
- **Dívidas até R$ 10.000**: R$ 150
- **Dívidas acima de R$ 10.000**: R$ 185

### 3. Compra de Dívida
- **Dívidas até R$ 10.000**: 30% do montante
- **Dívidas acima de R$ 10.000**: 25% do montante

## 🔗 Fluxo de Pagamento

Quando o usuário clica em "Pagar PIX":
```
1. Calcula o valor do serviço
2. Abre nova aba: https://pix.xdeals.online/{valor}
```

Exemplos:
- Score R$ 150 → `https://pix.xdeals.online/150`
- Limpa Nome R$ 185 → `https://pix.xdeals.online/185`
- Compra Dívida R$ 2500 → `https://pix.xdeals.online/2500`

## 🔗 API Endpoints

### Chat IA
```http
POST /api/chat
Content-Type: application/json

{
  "message": "Quero aumentar meu score",
  "history": []
}
```

## 🚀 Deploy

### Comandos
```bash
# Instalar dependências
bun install

# Configurar banco de dados
bun run db:push

# Desenvolvimento
bun run dev

# Build para produção
bun run build

# Iniciar em produção
bun run start
```

## 📞 Suporte

- **Site**: https://serasa.xdeals.online
- **PIX**: https://pix.xdeals.online
- **CNPJ**: 62.173.620/0131-68
- **Endereço**: SCN, Qd 02, Bl C, 109 – Sala 301, Asa Sul, Brasília – DF

---

**Desenvolvido por XDeals Brasil - Parceiro Oficial Serasa Experian**
