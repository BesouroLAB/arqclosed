"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    ArrowDown,
    Check,
    ChevronDown,
    MapPin,
    Ruler,
    Calendar,
    Award,
    Play,
    Star,
    List,
    Layout,
    Wallet,
    FileText,
    User,
    Music,
    Image as ImageIcon,
    Heart,
    Target,
    Clock,
    Navigation,
    CheckCircle2,
    Info,
    ArrowRight
} from "lucide-react"
import Link from 'next/link'
import LiveProposalPreview from "@/components/marketing/live-proposal-preview"

// ==========================================
// MOCK DATA: PROPOSTA VIVA (Studio Nãna / Mari)
// Cliente: Tiago Fernandes
// ==========================================
const mockProposalData = {
    clientName: "Tiago Fernandes",
    projectType: "Projeto de Quarto de Bebê",
    location: "Ribeirão Preto, SP",
    prazo: "20 dias úteis",
    metodologia: "Afeto",
    validaData: "23/02/2026"
}

export default function DemonstrativoPage() {

    // NAVIGATION LOGIC (App Style)
    const [activeSection, setActiveSection] = useState<string>("home")

    // SCROLL TRACKER for Active Section
    useEffect(() => {
        const handleIntersect = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
                    setActiveSection(entry.target.id)
                }
            })
        }
        const observer = new IntersectionObserver(handleIntersect, { root: null, rootMargin: '-20% 0px -20% 0px', threshold: 0.4 })
        document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec))
        return () => observer.disconnect()
    }, [])

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    // APP GRID ITEMS (8x Navigation)
    const gridItems = [
        { id: "metodologia", icon: <Heart className="w-6 h-6" strokeWidth={1.5} />, label: "Metodologia", color: "bg-[#FDFBF7]" },
        { id: "jornada", icon: <Target className="w-6 h-6" strokeWidth={1.5} />, label: "Sua Jornada", color: "bg-[#FDFBF7]" },
        { id: "investimento", icon: <Wallet className="w-6 h-6" strokeWidth={1.5} />, label: "Investimento", color: "bg-[#FDFBF7]" },
        { id: "moodboard", icon: <ImageIcon className="w-6 h-6" strokeWidth={1.5} />, label: "Inspirações", color: "bg-[#FDFBF7]" },
        { id: "perfil", icon: <User className="w-6 h-6" strokeWidth={1.5} />, label: "A Arquiteta", color: "bg-[#FDFBF7]" },
        { id: "playlist", icon: <Music className="w-6 h-6" strokeWidth={1.5} />, label: "Sons do Studio", color: "bg-[#FDFBF7]" },
        { id: "prazos", icon: <Clock className="w-6 h-6" strokeWidth={1.5} />, label: "Prazos", color: "bg-[#FDFBF7]" },
        { id: "atendimento", icon: <Info className="w-6 h-6" strokeWidth={1.5} />, label: "Atendimento", color: "bg-[#FDFBF7]" },
    ]

    return (
        <main className="min-h-screen bg-[#FAFAFA] text-[#2C2926] font-sans selection:bg-[#D4A373]/30 overflow-x-hidden">

            {/* APP TOP BAR - Minimalist and Fixed */}
            <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-[100] bg-gradient-to-b from-[#FAFAFA] to-transparent pointer-events-none">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-bold tracking-tight text-[#5C534B] font-serif italic pointer-events-auto">Studio Nãna</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-white rounded-full border border-[#E5E5E5] shadow-sm pointer-events-auto">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373]">Proposta Ativa</span>
                    </div>
                </div>
            </header>

            {/* HERO / WELCOME (Cinematic & Elegant) */}
            <section id="home" className="pt-24 pb-12 px-4 lg:px-12 max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center w-full relative"
                >
                    <p className="text-[#D4A373] text-[10px] font-bold uppercase tracking-[0.4em] mb-6">Proposta Exclusiva Para</p>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tighter text-[#2C2926] leading-none font-serif mb-12">
                        {mockProposalData.clientName}
                    </h1>

                    <div className="max-w-xl mx-auto border-t border-[#E5E5E5] pt-12">
                        <p className="text-xl md:text-2xl font-light text-[#5C534B] leading-relaxed italic font-serif">
                            “Mais do que desenhar um ambiente bonito, eu traduzo quem vocês são.”
                        </p>
                        <p className="text-[10px] uppercase font-bold text-[#A69C92] tracking-widest mt-6">— Mari Fernandes</p>
                    </div>
                </motion.div>

            </section>

            {/* APP GRID (8x Navigation like FinTech, glued right below Hero) */}
            <section className="px-4 lg:px-12 max-w-5xl mx-auto mb-32">
                <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4 p-4 md:p-6 bg-white rounded-[2.5rem] border border-[#E5E5E5] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                    {gridItems.map((item, i) => (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + (i * 0.05), duration: 0.5 }}
                            onClick={() => scrollTo(item.id)}
                            className="flex flex-col items-center gap-3 p-4 rounded-[1.5rem] hover:bg-[#FDFBF7] transition-all duration-300 group cursor-pointer"
                        >
                            <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[#FDFBF7] text-[#D4A373] border border-[#E5E5E5] group-hover:scale-110 group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                                {item.icon}
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-[#8b7d71] uppercase tracking-wider text-center group-hover:text-[#D4A373] transition-colors leading-tight">
                                {item.label}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </section>

            {/* CONTENT SECTIONS (Action Detail Cards) */}
            <div className="px-4 lg:px-12 max-w-5xl mx-auto space-y-32 pb-64">

                {/* METODOLOGIA SECTION */}
                <section id="metodologia" className="scroll-mt-32">
                    <div className="text-center mb-16">
                        <p className="text-[#D4A373] text-[10px] font-bold uppercase tracking-[0.4em] mb-4">Nossa Essência</p>
                        <h2 className="text-4xl lg:text-5xl font-serif text-[#2C2926]">Metodologia <span className="italic">Afeto</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-8">
                        {[
                            { n: "01", t: "Escutar", d: "Entendimento profundo da essência, desejos e necessidades da família." },
                            { n: "02", t: "Acolher", d: "Psicologia aplicada às cores e iluminação para o bem-estar do bebê." },
                            { n: "03", t: "Organizar", d: "Ambientes desenhados para a autonomia e leveza na rotina." },
                            { n: "04", t: "Desenvolver", d: "Móveis e espaços que evoluem junto com as fases da infância." },
                            { n: "05", t: "Conectar", d: "Um cenário para criar memórias afetivas duradouras." }
                        ].map((step, i) => (
                            <div key={i} className="flex gap-6 items-start group">
                                <span className="text-4xl font-serif italic text-[#D4A373]/30 group-hover:text-[#D4A373] transition-colors duration-500 mt-1">{step.n}</span>
                                <div>
                                    <h4 className="font-bold text-lg text-[#2C2926] mb-2">{step.t}</h4>
                                    <p className="text-sm text-[#8b7d71] font-light leading-relaxed">{step.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* VISUAL DIVIDER */}
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#E5E5E5] to-transparent" />

                {/* JORNADA SECTION - Clean Timeline */}
                <section id="jornada" className="scroll-mt-32">
                    <div className="mb-16">
                        <p className="text-[#D4A373] text-[10px] font-bold uppercase tracking-[0.4em] mb-4">O Caminho</p>
                        <h2 className="text-4xl lg:text-5xl font-serif text-[#2C2926]">Sua <span className="italic">Jornada</span></h2>
                    </div>

                    <div className="relative border-l border-[#D4A373]/20 pl-8 ml-4 space-y-16">
                        {[
                            { t: "Psicobriefing", d: "Reunião de escuta para extrair desejos e envio do guia de medidas." },
                            { t: "Projeto 3D", d: "Apresentação de layout, imagens realistas e aprovação." },
                            { t: "Caderno Técnico", d: "Tudo detalhado para a obra: gesso, elétrica, marcenaria e compras." },
                            { t: "Acompanhamento", d: "4 meses de suporte online via WhatsApp com os prestadores." },
                        ].map((item, i) => (
                            <div key={i} className="relative group">
                                <div className="absolute -left-[40px] top-1.5 w-4 h-4 bg-white border border-[#D4A373] rounded-full group-hover:bg-[#D4A373] transition-colors shadow-sm" />
                                <h4 className="font-bold text-xl text-[#2C2926] mb-3">{item.t}</h4>
                                <p className="text-[#5C534B] font-light text-base leading-relaxed max-w-lg">{item.d}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* VISUAL DIVIDER */}
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#E5E5E5] to-transparent" />

                {/* INVESTIMENTO (The Banking/App Checkout Card) */}
                <section id="investimento" className="scroll-mt-32">
                    <div className="text-center mb-16">
                        <p className="text-[#D4A373] text-[10px] font-bold uppercase tracking-[0.4em] mb-4">Aprovação Personalizada</p>
                        <h2 className="text-4xl lg:text-5xl font-serif text-[#2C2926]">Investimento</h2>
                    </div>

                    <LiveProposalPreview aiData={mockProposalData} />
                </section>

                {/* ARQUITETA PLACEHOLDER CARD */}
                <section id="perfil" className="scroll-mt-32">
                    <div className="bg-white p-6 md:p-12 rounded-[3rem] border border-[#E5E5E5] shadow-sm flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/3 aspect-[3/4] bg-[#FDFBF7] rounded-[2rem] overflow-hidden border border-[#E5E5E5] relative">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop"
                                alt="Arquiteta Mari"
                                className="w-full h-full object-cover filter contrast-75 brightness-110 saturate-50"
                            />
                        </div>
                        <div className="w-full md:w-2/3">
                            <h2 className="text-3xl font-serif text-[#2C2926] mb-2">Mariana Fernandes</h2>
                            <p className="text-[10px] font-bold text-[#D4A373] uppercase tracking-[0.3em] mb-8">Arquiteta e Fundadora</p>

                            <p className="text-[#5C534B] text-lg font-light leading-relaxed mb-6 font-serif italic">
                                "Tudo começa pela escuta. Entender a criança, a rotina, o sono e o que aquele espaço precisa resolver. O quartinho deixa de ser só um espaço bonito e passa a ser um lugar onde vocês constróem lembranças."
                            </p>

                            <div className="flex gap-4">
                                <span className="px-4 py-2 border border-[#E5E5E5] rounded-full text-[10px] uppercase font-bold text-[#8b7d71] tracking-widest">Neuroarquitetura</span>
                                <span className="px-4 py-2 border border-[#E5E5E5] rounded-full text-[10px] uppercase font-bold text-[#8b7d71] tracking-widest">Psicologia Infantil</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* STICKY FOOTER NAV (Seamless FinTech CTA) */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-5xl px-4 flex justify-end">
                <button
                    onClick={() => scrollTo("investimento")}
                    className="bg-[#2C2926] text-white px-10 py-5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#D4A373] transition-colors shadow-2xl flex items-center gap-3"
                >
                    Assinar Projeto <ArrowRight className="w-4 h-4" />
                </button>
            </nav>

            {/* APP FOOTER */}
            <footer className="py-24 text-center border-t border-[#E5E5E5] bg-[#FDFBF7] pb-48">
                <p className="text-[10px] font-bold text-[#A69C92] uppercase tracking-[0.5em] mb-6">ArqClose AI Demo x Studio Nãna</p>
                <div className="flex justify-center items-center gap-10 opacity-30 grayscale saturate-0">
                    <span className="text-xs font-serif italic text-black">Vogue Living</span>
                    <span className="text-xs font-serif italic text-black">Architectural Digest</span>
                    <span className="text-xs font-serif italic text-black">Casa Vogue</span>
                </div>
            </footer>

        </main>
    )
}
