'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { 
  TrendingUp, 
  Shield, 
  CreditCard,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  DollarSign,
  Users,
  Building2,
  ExternalLink,
  Clock,
  CheckCheck
} from 'lucide-react'

// Types
interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [activeService, setActiveService] = useState<string | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  
  // Payment flow state
  const [paymentStep, setPaymentStep] = useState<'form' | 'waiting' | 'confirmed'>('form')
  const [paymentValor, setPaymentValor] = useState<number>(0)
  
  // Score Service State
  const [scoreForm, setScoreForm] = useState({
    nome: '',
    cpf: '',
    contato: '',
    scoreAtual: 300,
    scoreDesejado: 500
  })
  
  // Limpa Nome Service State
  const [limpaNomeForm, setLimpaNomeForm] = useState({
    nome: '',
    cpf: '',
    contato: '',
    valorDivida: 'menor'
  })
  
  // Compra Divida Service State
  const [compraDividaForm, setCompraDividaForm] = useState({
    nome: '',
    cpf: '',
    contato: '',
    montanteDivida: '',
    entidadeCredora: ''
  })
  const [arquivoAnexo, setArquivoAnexo] = useState<File | null>(null)

  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  // Calcular valor do Score - Preços menos agressivos
  const calcularValorScore = () => {
    const scoreDesejado = scoreForm.scoreDesejado
    
    let valor = 75
    
    if (scoreDesejado <= 600) {
      valor = 75 + (scoreDesejado / 600) * 75
    } else if (scoreDesejado <= 900) {
      valor = 150 + ((scoreDesejado - 600) / 300) * 45
    } else {
      valor = 195
    }
    
    return Math.max(75, Math.min(195, valor)).toFixed(2)
  }

  // Calcular valor Limpa Nome
  const calcularValorLimpaNome = () => {
    return limpaNomeForm.valorDivida === 'menor' ? 150 : 185
  }

  // Calcular valor Compra Divida
  const calcularValorCompraDivida = () => {
    const montante = parseFloat(compraDividaForm.montanteDivida) || 0
    if (montante > 10000) {
      return montante * 0.25
    }
    return montante * 0.30
  }

  // Redirecionar para página de pagamento PIX
  const irParaPagamento = (valor: number) => {
    setPaymentValor(valor)
    setPaymentStep('waiting')
    // Abre em nova aba a página de pagamento
    window.open(`https://pix.xdeals.online/${valor}`, '_blank')
  }

  // Confirmar pagamento
  const confirmarPagamento = () => {
    setPaymentStep('confirmed')
  }

  // Chat IA
  const sendMessage = async () => {
    if (!chatInput.trim() || chatLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, userMessage])
    setChatInput('')
    setChatLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatInput,
          history: chatMessages
        })
      })

      const result = await response.json()
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.response || 'Desculpe, não consegui processar sua mensagem. Posso ajudar com informações sobre aumento de score, limpeza de nome ou compra de dívidas.',
        timestamp: new Date()
      }

      setChatMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Erro no chat:', error)
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Desculpe, tive um problema técnico. Por favor, tente novamente.',
        timestamp: new Date()
      }
      setChatMessages(prev => [...prev, errorMessage])
    } finally {
      setChatLoading(false)
    }
  }

  // Reset forms
  const resetForms = () => {
    setActiveService(null)
    setPaymentStep('form')
    setPaymentValor(0)
    setScoreForm({ nome: '', cpf: '', contato: '', scoreAtual: 300, scoreDesejado: 500 })
    setLimpaNomeForm({ nome: '', cpf: '', contato: '', valorDivida: 'menor' })
    setCompraDividaForm({ nome: '', cpf: '', contato: '', montanteDivida: '', entidadeCredora: '' })
    setArquivoAnexo(null)
  }

  // Open service modal
  const openService = (service: string) => {
    setActiveService(service)
    setPaymentStep('form')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-pink-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img 
                src="/serasa-logo.png" 
                alt="Serasa Logo" 
                className="h-10 w-auto"
              />
              <div className="hidden sm:block">
                <Badge variant="secondary" className="bg-pink-100 text-pink-700 hover:bg-pink-100">
                  Parceiro Oficial XDeals
                </Badge>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#servicos" className="text-sm font-medium text-slate-600 hover:text-pink-600 transition-colors">
                Serviços
              </a>
              <a href="https://www.serasa.com.br" target="_blank" rel="noopener noreferrer" 
                className="text-sm font-medium text-slate-600 hover:text-pink-600 transition-colors flex items-center gap-1">
                Site Oficial Serasa
                <ExternalLink className="h-3 w-3" />
              </a>
              <Button 
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                onClick={() => setChatOpen(true)}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Falar com Lucas
              </Button>
            </nav>

            <Button 
              variant="ghost" 
              className="md:hidden"
              onClick={() => setChatOpen(true)}
            >
              <MessageCircle className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-violet-600" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/10" />
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-transparent via-white/10 to-transparent transform rotate-12 animate-pulse" style={{animationDuration: '3s'}} />
        </div>
        
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
        }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative">
          <div className="text-center">
            <Badge className="mb-3 bg-white/25 text-white border border-white/30 backdrop-blur-sm hover:bg-white/25">
              Soluções Serasa - Parceiro Oficial XDeals Brasil
            </Badge>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3">
              SOLUÇÕES PARA A SUA
              <span className="relative block mt-1">
                <span className="relative inline-block">
                  <span 
                    className="text-yellow-300 drop-shadow-lg"
                    style={{
                      textShadow: '0 0 10px rgba(253, 224, 71, 0.8), 0 0 20px rgba(253, 224, 71, 0.6), 0 0 30px rgba(253, 224, 71, 0.4), 0 0 40px rgba(253, 224, 71, 0.2)'
                    }}
                  >
                    VIDA FINANCEIRA PESSOAL
                  </span>
                </span>
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto">
              Aumente seu Score, Limpe seu Nome ou Compre sua Dívida.
            </p>
          </div>
        </div>
        
        <div className="bg-black/20 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-white/80">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                <span>Protocolo Legal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>+10.000 Clientes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                <span>Parceiro Serasa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Conheça Nossos Serviços
            </h2>
            <p className="text-slate-600">
              Assista o vídeo e descubra como podemos ajudar você
            </p>
          </div>
          
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-pink-100">
            <iframe
              src="https://www.youtube.com/embed/k9Iewh47cF4"
              title="Serasa XDeals - Soluções Financeiras"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-16 sm:py-24 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Escolha o serviço ideal para sua situação financeira. 
              Atendimento especializado e processos 100% legais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {/* Service 1: Score */}
            <Card 
              className="relative overflow-hidden transition-all duration-500 group hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] cursor-pointer border-2 border-transparent hover:border-pink-200" 
              onClick={() => openService('score')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/0 via-pink-400/20 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="/score-image.png" 
                  alt="Aumento de Score"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center shadow-lg shadow-pink-500/30">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Aumente seu Score</CardTitle>
                <CardDescription>
                  Simule o aumento de score e aumente sua capacidade de financiamento ainda este mês.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-500" />
                    Simulação personalizada
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-500" />
                    De R$ 75 a R$ 195
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-500" />
                    Resultado Imediato
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                  onClick={(e) => { e.stopPropagation(); openService('score'); }}
                >
                  Simular Agora
                </Button>
              </CardFooter>
            </Card>

            {/* Service 2: Limpa Nome */}
            <Card 
              className="relative overflow-hidden transition-all duration-500 group hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] cursor-pointer border-2 border-transparent hover:border-purple-200" 
              onClick={() => openService('limpa')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 via-purple-400/20 to-violet-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="/limpa-nome-image.png" 
                  alt="Limpeza de Nome"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Limpe seu Nome</CardTitle>
                <CardDescription>
                  Protocolo de solicitação formal de limpeza de nome nos bancos de dados oficiais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-500" />
                    Dívidas até R$ 10.000: R$ 150
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-500" />
                    Dívidas acima: R$ 185
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-500" />
                    100% dentro da lei
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white"
                  onClick={(e) => { e.stopPropagation(); openService('limpa'); }}
                >
                  Limpar Nome
                </Button>
              </CardFooter>
            </Card>

            {/* Service 3: Compra Divida */}
            <Card 
              className="relative overflow-hidden transition-all duration-500 group hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] cursor-pointer border-2 border-transparent hover:border-violet-200" 
              onClick={() => openService('compra')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-400/0 via-violet-400/20 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="/compra-divida-image.png" 
                  alt="Compra de Dívida"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Compra de Dívida</CardTitle>
                <CardDescription>
                  Compramos sua dívida da entidade credora e retiramos a menção nos bancos de dados.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet-500" />
                    Pague 25-30% do montante
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet-500" />
                    Impostos, bancos, cartões, energia
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet-500" />
                    Respire aliviado agora
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white"
                  onClick={(e) => { e.stopPropagation(); openService('compra'); }}
                >
                  Negociar Dívida
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Score Dialog */}
      <Dialog open={activeService === 'score' && paymentStep === 'form'} onOpenChange={(open) => !open && resetForms()}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-pink-500" />
              Simulador de Aumento de Score
            </DialogTitle>
            <DialogDescription>
              Preencha seus dados para simular o aumento do seu Score
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="nome-score">Nome Completo</Label>
              <Input 
                id="nome-score" 
                value={scoreForm.nome}
                onChange={(e) => setScoreForm({...scoreForm, nome: e.target.value})}
                placeholder="Seu nome completo"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cpf-score">CPF</Label>
              <Input 
                id="cpf-score" 
                value={scoreForm.cpf}
                onChange={(e) => setScoreForm({...scoreForm, cpf: e.target.value})}
                placeholder="000.000.000-00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contato-score">Contato (WhatsApp)</Label>
              <Input 
                id="contato-score" 
                value={scoreForm.contato}
                onChange={(e) => setScoreForm({...scoreForm, contato: e.target.value})}
                placeholder="(00) 00000-0000"
              />
            </div>
            
            <Separator />
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Score Atual: <span className="font-bold text-pink-600">{scoreForm.scoreAtual}</span></Label>
                <Slider 
                  value={[scoreForm.scoreAtual]} 
                  onValueChange={(v) => setScoreForm({...scoreForm, scoreAtual: v[0]})}
                  min={0} 
                  max={1000} 
                  step={10}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Score Desejado: <span className="font-bold text-purple-600">{scoreForm.scoreDesejado}</span></Label>
                <Slider 
                  value={[scoreForm.scoreDesejado]} 
                  onValueChange={(v) => setScoreForm({...scoreForm, scoreDesejado: v[0]})}
                  min={scoreForm.scoreAtual} 
                  max={1000} 
                  step={10}
                />
              </div>
              
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4 border border-pink-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Aumento:</span>
                  <span className="font-medium text-pink-600">+{scoreForm.scoreDesejado - scoreForm.scoreAtual} pontos</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Valor a pagar:</span>
                  <span className="font-bold text-xl text-purple-600">R$ {calcularValorScore()}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForms} className="flex-1">
              Cancelar
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
              disabled={!scoreForm.nome || !scoreForm.cpf || !scoreForm.contato}
              onClick={() => irParaPagamento(parseFloat(calcularValorScore()))}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Pagar R$ {calcularValorScore()}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Limpa Nome Dialog */}
      <Dialog open={activeService === 'limpa' && paymentStep === 'form'} onOpenChange={(open) => !open && resetForms()}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-500" />
              Serviço Limpa Nome
            </DialogTitle>
            <DialogDescription>
              Protocolo de limpeza de nome nos bancos de dados oficiais
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="nome-limpa">Nome Completo</Label>
              <Input 
                id="nome-limpa" 
                value={limpaNomeForm.nome}
                onChange={(e) => setLimpaNomeForm({...limpaNomeForm, nome: e.target.value})}
                placeholder="Seu nome completo"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cpf-limpa">CPF</Label>
              <Input 
                id="cpf-limpa" 
                value={limpaNomeForm.cpf}
                onChange={(e) => setLimpaNomeForm({...limpaNomeForm, cpf: e.target.value})}
                placeholder="000.000.000-00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contato-limpa">Contato (WhatsApp)</Label>
              <Input 
                id="contato-limpa" 
                value={limpaNomeForm.contato}
                onChange={(e) => setLimpaNomeForm({...limpaNomeForm, contato: e.target.value})}
                placeholder="(00) 00000-0000"
              />
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <Label>Valor total das dívidas:</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant={limpaNomeForm.valorDivida === 'menor' ? 'default' : 'outline'}
                  className={limpaNomeForm.valorDivida === 'menor' ? 'bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white h-auto py-3' : 'h-auto py-3'}
                  onClick={() => setLimpaNomeForm({...limpaNomeForm, valorDivida: 'menor'})}
                >
                  Até R$ 10.000
                  <br />
                  <span className="font-bold">R$ 150</span>
                </Button>
                <Button 
                  variant={limpaNomeForm.valorDivida === 'maior' ? 'default' : 'outline'}
                  className={limpaNomeForm.valorDivida === 'maior' ? 'bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white h-auto py-3' : 'h-auto py-3'}
                  onClick={() => setLimpaNomeForm({...limpaNomeForm, valorDivida: 'maior'})}
                >
                  Acima R$ 10.000
                  <br />
                  <span className="font-bold">R$ 185</span>
                </Button>
              </div>
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-xs text-amber-700">
                <strong>Nota:</strong> A limpeza de nome não quita a dívida com a entidade credora. 
                Este protocolo permite a separação da dívida financeira do espelhamento de cálculo 
                de Índice Score/Negativação. Protocolo 100% enquadrado na legislação brasileira.
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForms} className="flex-1">
              Cancelar
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white"
              disabled={!limpaNomeForm.nome || !limpaNomeForm.cpf || !limpaNomeForm.contato}
              onClick={() => irParaPagamento(calcularValorLimpaNome())}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Pagar R$ {calcularValorLimpaNome()}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Compra Divida Dialog */}
      <Dialog open={activeService === 'compra' && paymentStep === 'form'} onOpenChange={(open) => !open && resetForms()}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-violet-500" />
              Compra de Dívida
            </DialogTitle>
            <DialogDescription>
              Compramos sua dívida e retiramos a menção nos bancos de dados
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="nome-compra">Nome Completo</Label>
              <Input 
                id="nome-compra" 
                value={compraDividaForm.nome}
                onChange={(e) => setCompraDividaForm({...compraDividaForm, nome: e.target.value})}
                placeholder="Seu nome completo"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cpf-compra">CPF</Label>
              <Input 
                id="cpf-compra" 
                value={compraDividaForm.cpf}
                onChange={(e) => setCompraDividaForm({...compraDividaForm, cpf: e.target.value})}
                placeholder="000.000.000-00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contato-compra">Contato (WhatsApp)</Label>
              <Input 
                id="contato-compra" 
                value={compraDividaForm.contato}
                onChange={(e) => setCompraDividaForm({...compraDividaForm, contato: e.target.value})}
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="montante">Montante em Dívida (R$)</Label>
              <Input 
                id="montante" 
                type="number"
                value={compraDividaForm.montanteDivida}
                onChange={(e) => setCompraDividaForm({...compraDividaForm, montanteDivida: e.target.value})}
                placeholder="0,00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="entidade">Entidade Credora</Label>
              <Input 
                id="entidade" 
                value={compraDividaForm.entidadeCredora}
                onChange={(e) => setCompraDividaForm({...compraDividaForm, entidadeCredora: e.target.value})}
                placeholder="Nome da empresa credora"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="arquivo">Anexar Boleto/Fatura/Email (opcional)</Label>
              <Input 
                id="arquivo" 
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={(e) => setArquivoAnexo(e.target.files?.[0] || null)}
              />
            </div>
            
            {compraDividaForm.montanteDivida && parseFloat(compraDividaForm.montanteDivida) > 0 && (
              <div className="bg-gradient-to-r from-violet-50 to-pink-50 rounded-lg p-4 border border-violet-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Valor da dívida:</span>
                  <span className="font-medium">R$ {parseFloat(compraDividaForm.montanteDivida).toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Percentual:</span>
                  <span className="font-medium text-violet-600">
                    {parseFloat(compraDividaForm.montanteDivida) > 10000 ? '25%' : '30%'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Valor a pagar hoje:</span>
                  <span className="font-bold text-xl text-purple-600">
                    R$ {calcularValorCompraDivida().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForms} className="flex-1">
              Cancelar
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white"
              disabled={!compraDividaForm.nome || !compraDividaForm.cpf || !compraDividaForm.contato || !compraDividaForm.montanteDivida || !compraDividaForm.entidadeCredora}
              onClick={() => irParaPagamento(calcularValorCompraDivida())}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Pagar com PIX
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Waiting Payment Confirmation Dialog */}
      <Dialog open={paymentStep === 'waiting'} onOpenChange={(open) => !open && resetForms()}>
        <DialogContent className="max-w-md">
          <DialogHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-purple-600 animate-pulse" />
            </div>
            <DialogTitle>Pagamento em Aberto</DialogTitle>
            <DialogDescription>
              Realize o pagamento PIX na janela que foi aberta
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4 text-center border border-pink-100">
              <p className="text-sm text-slate-600 mb-1">Valor do pagamento:</p>
              <p className="font-bold text-2xl text-purple-600">
                R$ {paymentValor.toFixed(2)}
              </p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-700 text-center">
                <strong>Dica:</strong> Se a janela de pagamento não abriu automaticamente, 
                verifique se o bloqueador de pop-ups está desativado.
              </p>
            </div>
            
            <Button 
              variant="outline"
              className="w-full"
              onClick={() => window.open(`https://pix.xdeals.online/${paymentValor}`, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Reabrir página de pagamento
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForms} className="flex-1">
              Cancelar
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              onClick={confirmarPagamento}
            >
              <CheckCheck className="h-4 w-4 mr-2" />
              Já paguei
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Confirmed Dialog */}
      <Dialog open={paymentStep === 'confirmed'} onOpenChange={(open) => !open && resetForms()}>
        <DialogContent className="max-w-md">
          <DialogHeader className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <DialogTitle className="text-green-700">Pagamento Confirmado!</DialogTitle>
            <DialogDescription>
              Recebemos a confirmação do seu pagamento
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800">Pagamento em processamento</p>
                  <p className="text-xs text-green-700 mt-1">
                    Seu pedido está sendo processado e você receberá uma confirmação 
                    em breve no seu WhatsApp.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-amber-800">Prazo de tratamento</p>
                  <p className="text-xs text-amber-700 mt-1">
                    O tratamento do seu pedido será realizado em até 48 horas úteis. 
                    A atualização das bases oficiais será refletida no próximo ciclo 
                    de atualização do Score.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-purple-800">Suporte disponível</p>
                  <p className="text-xs text-purple-700 mt-1">
                    Em caso de dúvidas, entre em contato pelo WhatsApp ou fale com 
                    nosso atendente virtual Lucas.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <Button 
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
            onClick={resetForms}
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Concluir
          </Button>
        </DialogContent>
      </Dialog>

      {/* Chat Dialog */}
      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="max-w-md max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <img src="/lucas-avatar.png" alt="Lucas" className="w-8 h-8 rounded-full" />
              Lucas - Atendente Virtual
            </DialogTitle>
            <DialogDescription>
              Olá! Como posso ajudar você hoje?
            </DialogDescription>
          </DialogHeader>
          
          <div className="h-64 overflow-y-auto space-y-3 py-4">
            {chatMessages.length === 0 && (
              <div className="text-center text-slate-500 text-sm py-8">
                <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>Olá! Sou o Lucas, assistente virtual da Serasa XDeals.</p>
                <p className="mt-2">Como posso ajudar você hoje?</p>
              </div>
            )}
            
            {chatMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' 
                      : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 rounded-lg p-3">
                  <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>
          
          <div className="flex gap-2">
            <Input 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Digite sua mensagem..."
              className="flex-1"
            />
            <Button 
              onClick={sendMessage}
              disabled={!chatInput.trim() || chatLoading}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/serasa-logo.png" 
                  alt="Serasa Logo" 
                  className="h-8 w-auto brightness-0 invert"
                />
                <span className="text-white font-semibold">XDeals Parceiro Oficial</span>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                Soluções financeiras para sua vida. Parceiro oficial Serasa Experian.
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Brasília – ST SCN, S/N, Qd 02, Bl C, 109 – Sala 301
                </p>
                <p className="text-slate-500">Bairro Asa Sul, Brasília – DF – CEP 70302-911</p>
                <p className="text-slate-500">CNPJ: 62.173.620/0131-68</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Serviços</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Aumento de Score</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Limpa Nome</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Compra de Dívida</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Consultoria Financeira</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Contato</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: (61) 99999-9999
                </li>
                <li className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  <a href="https://serasa.xdeals.online" className="hover:text-pink-400 transition-colors">
                    serasa.xdeals.online
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8 bg-slate-700" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2025 Serasa XDeals - Parceiro Oficial. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-300 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
