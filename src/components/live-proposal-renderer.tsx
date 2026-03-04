"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Bell, Smartphone, ShieldCheck, CreditCard, Sparkles, Download, CheckCircle2, Clock } from "lucide-react"
import { PropostaData } from "@/store/use-proposal-store"

interface LiveProposalRendererProps {
    data: PropostaData
    onAccept?: () => Promise<void>
    isAccepted?: boolean
    isInteractive?: boolean
}

export function LiveProposalRenderer({
    data,
    onAccept,
    isAccepted = false,
    isInteractive = true
}: LiveProposalRendererProps) {
    const [scrolled, setScrolled] = useState(false)
    const [accepted, setAccepted] = useState(isAccepted)

    useEffect(() => {
        setAccepted(isAccepted)
    }, [isAccepted])

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleAccept = async () => {
        if (onAccept) {
            await onAccept()
            setAccepted(true)
        } else {
            setAccepted(true)
        }
    }

    const formatCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

    // Only sum selected or mandatory items
    const selectedItems = data.itens?.filter(i => i.selecionado || i.obrigatorio) || []
    const totalValue = selectedItems.reduce((acc, curr) => acc + (Number(curr.preco) || 0), 0)

    const primaryColor = data.corPrimaria || "#FF4D00"

    return (
        <div className="bg-[#FDFDFD] text-black selection:bg-black selection:text-white relative">
            {/* Client Header */}
            <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
                <div className="container mx-auto max-w-5xl px-6">
                    <div className="bg-white/80 backdrop-blur-2xl border border-black/5 rounded-2xl px-8 py-4 flex items-center justify-between shadow-2xl shadow-black/5">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-xs italic">
                                AC
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">Proposta Viva</div>
                                <div className="text-xs font-bold font-mono lowercase tracking-tight">{data.cliente || "Cliente"}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                                <span className="text-[9px] font-bold text-accent uppercase tracking-widest">Online</span>
                            </div>
                            <Button size="sm" className="rounded-full bg-black text-white px-6 font-bold text-[10px] tracking-wide uppercase">
                                Download PDF
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-40 pb-40">
                <div className="container mx-auto max-w-4xl px-6">

                    {/* Hero / Greeting */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-24"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[1px] w-12 bg-black/10" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Apresentação Técnica</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
                            {data.tipo || 'Projeto Especial'} <br />
                            <span className="italic font-serif" style={{ color: primaryColor }}>{data.cliente || 'Cliente'}.</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-black/90 font-medium max-w-3xl leading-tight mb-12">
                            {data.argumentoVenda || 'Uma proposta pensada exclusivamente para você.'}
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 bg-black/[0.02] border border-black/[0.05] rounded-2xl">
                                <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold mb-1">Localização</div>
                                <div className="text-sm font-bold truncate">{data.localizacao || "Não Informado"}</div>
                            </div>
                            <div className="p-4 bg-black/[0.02] border border-black/[0.05] rounded-2xl">
                                <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold mb-1">Área Aproximada</div>
                                <div className="text-sm font-bold">{data.metragem ? `${data.metragem} m²` : "Sob Consulta"}</div>
                            </div>
                            <div className="p-4 bg-black/[0.02] border border-black/[0.05] rounded-2xl">
                                <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold mb-1">Duração Est.</div>
                                <div className="text-sm font-bold">{data.prazo || "A combinar"}</div>
                            </div>
                            <div className="p-4 bg-black text-white rounded-2xl">
                                <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Estilo</div>
                                <div className="text-sm font-bold truncate">{data.estiloArquitetonico || "Personalizado"}</div>
                            </div>
                        </div>
                    </motion.section>

                    {/* Moodboard & Concept */}
                    <section className="mb-32">
                        <div className="flex items-center justify-between mb-12">
                            <h3 className="text-3xl font-bold tracking-tight italic font-serif">O Conceito Visual</h3>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">Direção Criativa</div>
                        </div>

                        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 h-[450px]">
                            {/* Main Moodboard Image */}
                            <div className="col-span-4 row-span-2 rounded-3xl bg-black/5 overflow-hidden group relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                                    alt="Concept Main"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                <div className="absolute bottom-6 left-6 text-white font-bold text-lg italic font-serif z-10">A Essência</div>
                            </div>

                            {/* Secondary Images */}
                            <div className="col-span-2 row-span-1 rounded-3xl bg-black/5 overflow-hidden group relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600607687940-4e2a09695d51?auto=format&fit=crop&q=80&w=600"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    alt="Concept 2"
                                />
                            </div>

                            <div className="col-span-2 row-span-1 border border-black/10 rounded-3xl flex items-center justify-center p-6 text-center bg-white">
                                <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed text-black/40">Curadoria de <br /> Texturas & Cores</p>
                            </div>

                            <div className="col-span-2 row-span-1 rounded-3xl bg-black/5 overflow-hidden group relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    alt="Concept 3"
                                />
                            </div>

                            <div className="col-span-2 row-span-1 border border-black/5 bg-[#F9F9F9] rounded-3xl overflow-hidden group relative">
                                <img
                                    src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=600"
                                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    alt="Concept 4"
                                />
                            </div>
                        </div>

                        <div className="mt-8 p-10 bg-white border border-black/5 rounded-[2.5rem] shadow-xl shadow-black/[0.01]">
                            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/30 mb-6 text-center">Memorial Descritivo / Intenções</h4>
                            <p className="text-xl text-black/70 leading-relaxed text-center font-medium max-w-2xl mx-auto italic font-serif">
                                "{data.memorial || "O projeto busca equilibrar funcionalidade técnica com a personalidade única do cliente, priorizando materiais naturais e fluidez espacial."}"
                            </p>
                        </div>
                    </section>

                    {/* Interactive Scope & Pricing */}
                    <section className="mb-32">
                        <div className="bg-white border border-black/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-black/[0.02]">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold tracking-tight italic font-serif">O Investimento</h3>
                                    <p className="text-[10px] font-bold uppercase tracking-widest mt-1" style={{ color: primaryColor }}>Detalhamento Completo do Escopo</p>
                                </div>
                                <div className="px-8 py-4 bg-black text-white rounded-full text-lg font-bold tracking-tighter shadow-xl shadow-black/20">
                                    Total: {formatCurrency(totalValue)}
                                </div>
                            </div>

                            <div className="space-y-4">
                                {selectedItems.length > 0 ? (
                                    selectedItems.map((item: any, i: number) => (
                                        <div key={i} className={`p-6 rounded-3xl border transition-all hover:scale-[1.01] duration-300 ${item.obrigatorio ? 'border-black/5 bg-black/[0.01]' : 'border-dashed border-black/10 opacity-70'}`}>
                                            <div className="flex items-start justify-between gap-6">
                                                <div className="flex gap-4">
                                                    <div className={`mt-1 h-6 w-6 shrink-0 rounded-full border-2 flex items-center justify-center ${item.obrigatorio ? 'bg-black border-black text-white' : 'border-black/20 text-transparent'}`}>
                                                        {item.obrigatorio ? <CheckCircle2 className="w-4 h-4" /> : <Sparkles className="w-3.5 h-3.5 text-black/20" />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-lg tracking-tight mb-1 flex items-center gap-2">
                                                            {item.nome}
                                                            {!item.obrigatorio && <span className="text-[9px] uppercase tracking-widest bg-black/5 px-2 py-0.5 rounded-full text-black/40 font-bold">Opcional</span>}
                                                        </h4>
                                                        <p className="text-sm text-black/50 font-medium leading-relaxed max-w-lg">{item.descricao}</p>
                                                    </div>
                                                </div>
                                                <div className="text-base font-bold font-mono tracking-tighter shrink-0 pt-1">
                                                    {formatCurrency(Number(item.preco) || 0)}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-black/40 text-center py-8 font-mono uppercase tracking-widest">Nenhum escopo detalhado selecionado.</p>
                                )}
                            </div>

                            <div className="mt-12 grid md:grid-cols-2 gap-6">
                                {data.condicoesPagamento && (
                                    <div className="p-8 rounded-[2rem] border bg-black/[0.02] border-black/5">
                                        <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2 text-black/40">
                                            <CreditCard className="w-4 h-4" /> Condições de Pagamento
                                        </h4>
                                        <p className="text-sm font-bold text-black/80">{data.condicoesPagamento}</p>
                                        <div className="mt-4 flex gap-4 text-[10px] font-mono uppercase tracking-tight text-black/30">
                                            <span>Entrada: {data.entradaPercentual}%</span>
                                            <span>Parcelado em: {data.parcelas}x</span>
                                        </div>
                                    </div>
                                )}
                                <div className="p-8 rounded-[2rem] border bg-black/[0.02] border-black/5">
                                    <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2 text-black/40">
                                        <ShieldCheck className="w-4 h-4" /> Garantia Técnica
                                    </h4>
                                    <p className="text-[11px] font-medium text-black/60 leading-relaxed">
                                        {data.garantias || "O projeto inclui Registro de Responsabilidade Técnica (RRT) e conformidade com as normas ABNT vigentes."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Timeline Experiência */}
                    {data.incluirTimeline && (
                        <section className="mb-32">
                            <div className="flex flex-col items-center mb-16">
                                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-black/30 mb-4 text-center">A Jornada do Seu Projeto</span>
                                <h3 className="text-4xl font-bold tracking-tight italic font-serif text-center">Onde o Sonho Vira Realidade.</h3>
                            </div>

                            <div className="relative">
                                {/* Vertical Line */}
                                <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-black/5 hidden md:block" />

                                <div className="space-y-12">
                                    {data.cronograma?.map((step: any, idx: number) => (
                                        <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                            <div className="flex-1 text-center md:text-right">
                                                {idx % 2 === 0 ? (
                                                    <div>
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D00]">{step.prazo}</span>
                                                        <h4 className="text-xl font-bold tracking-tight mb-2 mt-1">{step.etapa}</h4>
                                                        <p className="text-xs text-black/50 leading-relaxed font-medium">{step.descricao}</p>
                                                    </div>
                                                ) : <div className="hidden md:block" />}
                                            </div>

                                            <div className="w-12 h-12 rounded-full bg-white border-4 border-[#FDFDFD] shadow-xl flex items-center justify-center shrink-0 z-10 font-bold text-xs ring-1 ring-black/5">
                                                {idx + 1}
                                            </div>

                                            <div className="flex-1 text-center md:text-left">
                                                {idx % 2 !== 0 ? (
                                                    <div>
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D00]">{step.prazo}</span>
                                                        <h4 className="text-xl font-bold tracking-tight mb-2 mt-1">{step.etapa}</h4>
                                                        <p className="text-xs text-black/50 leading-relaxed font-medium">{step.descricao}</p>
                                                    </div>
                                                ) : <div className="hidden md:block" />}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Diferenciais Section */}
                    <section className="mb-32">
                        <div className="bg-black p-12 md:p-20 rounded-[3rem] text-white">
                            <div className="max-w-3xl mx-auto text-center">
                                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-6 block">Por que escolher nosso escritório?</span>
                                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-12 leading-tight">Compromisso com a <span className="text-[#FF4D00] italic font-serif">Exclusividade</span> e Rigor Técnico.</h3>

                                <div className="grid md:grid-cols-3 gap-8">
                                    {data.diferenciais?.map((dif: string, i: number) => (
                                        <div key={i} className="text-center group">
                                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#FF4D00] transition-colors duration-500">
                                                <CheckCircle2 className="w-5 h-5 text-[#FF4D00] group-hover:text-white" />
                                            </div>
                                            <p className="text-sm font-bold tracking-tight text-white/80">{dif}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Chat & Interaction */}
                    {isInteractive && (
                        <section className="mb-32">
                            <div className="grid md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-2xl font-bold tracking-tight mb-6 italic font-serif">Alguma dúvida?</h3>
                                    <p className="text-black/40 text-sm leading-relaxed mb-8">
                                        comente diretamente na proposta. eu serei notificado instantaneamente e responderei aqui mesmo.
                                    </p>
                                    <div className="border border-black/5 rounded-2xl p-4 bg-white shadow-xl shadow-black/5">
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                placeholder="Escreva sua mensagem principal aqui..."
                                                className="flex-1 bg-black/[0.02] border border-black/5 rounded-full px-4 text-xs focus:ring-1 outline-none"
                                            />
                                            <Button size="icon" className="rounded-full bg-black text-white px-4 shrink-0 transition-transform active:scale-95">
                                                Enviar
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-center items-center text-center p-12 border border-black/5 rounded-[2.5rem] bg-black/[0.01]">
                                    <Bell className="w-12 h-12 text-black/10 mb-6" />
                                    <h4 className="font-bold text-lg mb-2">Notificações Ativas</h4>
                                    <p className="text-[10px] text-black/30 uppercase tracking-widest font-bold">o arquiteto está online agora</p>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Final Approval */}
                    {isInteractive && (
                        <section className="pt-20 border-t border-black/5 text-center relative z-10">
                            <AnimatePresence mode="wait">
                                {!accepted ? (
                                    <motion.div
                                        key="accept"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.1 }}
                                    >
                                        <h3 className="text-4xl font-bold tracking-tight mb-8">Pronto para começar?</h3>
                                        <p className="text-black/40 text-base mb-12 max-w-xl mx-auto">
                                            Ao clicar em aprovar, o contrato padrão será gerado e o projeto entrará em nosso cronograma produtivo imediatamente.
                                        </p>
                                        <Button
                                            onClick={handleAccept}
                                            className="h-20 px-16 rounded-full bg-[#28C840] hover:bg-[#28C840]/90 text-white font-bold text-lg tracking-tight transition-all shadow-2xl shadow-[#28C840]/30"
                                        >
                                            Aprovar Proposta Oficialmente
                                        </Button>
                                        <div className="mt-8 flex items-center justify-center gap-6 opacity-30">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className="w-4 h-4" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Contrato Seguro</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="py-20"
                                    >
                                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-green-500/20">
                                            <CheckCircle2 className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-4xl font-bold tracking-tight mb-4 text-green-600">Parabéns pelo novo projeto!</h3>
                                        <p className="text-black/50 text-base mb-12 font-medium">
                                            Recebemos seu sim oficial. O arquiteto foi notificado e os próximos passos já estão a caminho.
                                        </p>
                                        <Button
                                            variant="outline"
                                            className="h-14 px-10 rounded-full border-black/20 text-black/60 font-bold text-xs uppercase tracking-widest hover:bg-black/5 hover:text-black transition-colors"
                                        >
                                            <Download className="w-4 h-4 mr-2" /> Baixar PDF Garantia
                                        </Button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </section>
                    )}

                </div>
            </main>

            {/* Sticker Menu / Sticky Footer (Neuromarketing CTA) */}
            <AnimatePresence>
                {scrolled && !accepted && isInteractive && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-6 left-0 w-full z-50 px-6 pointer-events-none"
                    >
                        <div className="max-w-2xl mx-auto bg-black/90 backdrop-blur-xl p-3 md:p-4 rounded-3xl md:rounded-full border border-white/10 shadow-2xl shadow-black/40 pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4 pl-2">
                                <div className="hidden md:flex w-10 h-10 bg-white/10 rounded-full items-center justify-center text-white">
                                    <Smartphone className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm tracking-tight leading-tight">Gostou da proposta?</p>
                                    <p className="text-white/50 text-[10px] uppercase font-mono tracking-widest hidden md:block">Fale direto com o arquiteto ou aprove.</p>
                                </div>
                            </div>
                            <div className="flex w-full md:w-auto items-center gap-2">
                                <Button
                                    variant="outline"
                                    className="flex-1 md:flex-none h-12 rounded-full border-white/20 text-white hover:bg-white hover:text-black font-bold text-xs bg-transparent"
                                >
                                    Dúvidas no WhatsApp
                                </Button>
                                <Button
                                    onClick={handleAccept}
                                    className="flex-1 md:flex-none h-12 rounded-full bg-[#28C840] hover:bg-[#28C840]/90 text-white font-bold text-xs shadow-[0_0_20px_rgba(40,200,64,0.3)]"
                                >
                                    Aprovar Agora
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Experience Footer */}
            <footer className="py-20 bg-black text-white/40 text-center flex flex-col items-center">
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center mb-6">
                    <Sparkles className="w-4 h-4 text-white/30" />
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.5em] mb-4 text-white/30">Powered by ArqClose. Platform</div>
                <div className="text-[8px] font-mono uppercase tracking-[0.2em] text-white/20">© 2025 - Contratos Inteligentes - Secure Runtime Environment</div>
            </footer>
        </div>
    )
}
