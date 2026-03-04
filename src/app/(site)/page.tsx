"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FolderContainer } from "@/components/ui/folder-container"
import {
    Eye, Bell, ChevronRight, MousePointer2, Layout, Zap, Target, Ruler,
    PenTool, Layers, BarChart3, Smartphone, Flame, ShieldCheck, CreditCard,
    Globe, Sparkles, Shield, Clock, Palette, ArrowRight, UserCheck, TrendingUp,
    Building2, Megaphone, Cpu, FileText,
    PieChart,
    Settings
} from "lucide-react"

// --- INTERNAL COMPONENTS ---

const ArchitecturalRefinementBackground = () => {
    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])
    if (!mounted) return null
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(90deg, #000 0.5px, transparent 0.5px)', backgroundSize: '100px 100px' }} />
            <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#000 0.2px, transparent 0.2px), linear-gradient(90deg, #000 0.2px, transparent 0.2px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.02]">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-[0.5px] border-black rounded-full"
                />
            </div>
        </div>
    )
}

const TypewriterText = ({ words }: { words: string[] }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    useEffect(() => {
        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 2000);
            return;
        }
        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }
        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 75 : 150);
        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words]);

    return (
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-black/50 lowercase italic">
            {words[index].substring(0, subIndex).toLowerCase().replace(/_/g, ' ')}
            <span className="animate-pulse">_</span>
        </span>
    );
};

const WindowStack = () => {
    const [hovered, setHovered] = useState(false)
    const stack = [
        { title: "SISTEMA.VIRTUAL.PREVIEW", path: "042_RESIDENCIAL > SPECS", color: "bg-white", content: "Planos Técnicos v4.2" },
        { title: "VISUALIZADOR.CLIENTE", path: "REMOTE > VIEWPORT", color: "bg-secondary/30", content: "Visualização em Tempo Real" },
        { title: "PROPOSTA.FINAL.EXEC", path: "CORE > EXPORT", color: "bg-white", content: "Proposta Executiva" }
    ]

    return (
        <div
            className="relative h-[300px] md:h-[512px] w-full max-w-[512px] mx-auto scale-75 md:scale-100"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {stack.map((item, i) => (
                <motion.div
                    key={i}
                    animate={{
                        x: hovered ? (i - 1) * 60 : 0,
                        y: hovered ? (i - 1) * -40 : i * 20,
                        rotate: hovered ? (i - 1) * 5 : 0,
                        scale: hovered ? 1 : 1 - i * 0.05,
                        zIndex: stack.length - i
                    }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                >
                    <FolderContainer
                        title={item.title}
                        path={item.path}
                        containerClassName="h-full w-full !mb-0 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)]"
                    >
                        <div className={`h-full w-full ${item.color} p-8 flex flex-col justify-center items-center text-center`}>
                            {i === 0 ? (
                                <>
                                    <h4 className="font-sans text-3xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic">Arquitetura de Alto Impacto.</h4>
                                    <div className="grid grid-cols-3 gap-4 w-full">
                                        {[1, 2, 3].map(n => (
                                            <div
                                                key={n}
                                                className="aspect-square rounded-xl bg-cover bg-center border border-black/5 shadow-xl transition-transform hover:scale-105"
                                                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=300&h=300')` }}
                                            />
                                        ))}
                                    </div>
                                </>
                            ) : i === 1 ? (
                                <div className="w-full h-full rounded-xl overflow-hidden relative shadow-2xl group border border-black/5">
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600')` }} />
                                    <div className="absolute inset-0 bg-black/10" />
                                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm border border-black/10 flex items-center gap-3 shadow-lg text-left">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
                                        <div>
                                            <div className="text-[10px] font-bold tracking-widest uppercase">VISTA_DO_CLIENTE</div>
                                            <div className="text-[10px] font-mono text-black/60">Living Room_v2.0</div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-4 opacity-20">
                                    <Layout className="w-12 h-12" />
                                    <p className="text-xs font-mono uppercase tracking-[0.4em]">SISTEMA.PLANO.042</p>
                                </div>
                            )}
                        </div>
                    </FolderContainer>
                </motion.div>
            ))}
        </div>
    )
}

const PDFVsLiveComparison = () => {
    return (
        <div className="grid md:grid-cols-2 gap-4 h-[400px] w-full">
            <div className="group relative border border-black/5 rounded-[2.5rem] bg-black/[0.02] overflow-hidden p-8 flex flex-col justify-center items-center text-center">
                <div className="absolute top-4 left-6 text-xs font-mono opacity-40 tracking-widest uppercase">legacy_format / pdf.old</div>
                <div className="relative w-32 h-44 bg-white shadow-sm border border-black/5 rounded-sm mb-6 flex flex-col p-4 opacity-40 group-hover:opacity-20 transition-opacity">
                    <div className="w-full h-2 bg-black/10 mb-2" />
                    <div className="w-2/3 h-2 bg-black/10 mb-6" />
                    <div className="flex-1 w-full bg-black/[0.02] border border-dashed border-black/10 mb-4" />
                    <div className="w-full h-4 bg-black/5" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Smartphone className="w-12 h-12 text-black/20 mb-4 animate-bounce" />
                    <p className="text-xs font-bold uppercase tracking-widest">Pinch Zoom / Ilegível</p>
                </div>
                <h4 className="font-bold text-xs uppercase tracking-widest opacity-50 mt-4 font-mono">Caos Analógico</h4>
            </div>

            <div className="group relative border border-black/10 rounded-[2.5rem] bg-white overflow-hidden p-8 flex flex-col justify-center items-center text-center shadow-xl">
                <div className="absolute top-4 left-6 text-xs font-mono text-[#FF4D00]/50 tracking-widest uppercase">arqclose_runtime / live.v2</div>
                <div className="w-full max-w-[240px] bg-white rounded-xl shadow-2xl border border-black/5 overflow-hidden">
                    <div className="bg-[#FCFCFC] p-3 border-b border-black/5 flex gap-1">
                        <div className="w-1 h-1 rounded-full bg-black/20" />
                        <div className="w-1 h-1 rounded-full bg-black/20" />
                    </div>
                    <div className="p-4 space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse" />
                            <div className="h-1.5 w-20 bg-black/5 rounded-full" />
                        </div>
                        <div className="h-24 w-full bg-black/[0.02] rounded-lg border border-black/5" />
                        <div className="flex justify-between items-center pt-2">
                            <div className="h-4 w-12 bg-[#FF4D00]/20 rounded-full" />
                            <div className="h-6 w-16 bg-black rounded-full" />
                        </div>
                    </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-40 h-40 bg-[#FF4D00] rounded-full blur-[60px]"
                    />
                </div>
                <h4 className="font-bold text-xs uppercase tracking-widest mt-8 font-mono">Impacto Digital</h4>
            </div>
        </div>
    )
}

const ToastSimulation = () => (
    <div className="absolute -top-12 -right-12 z-50 w-72">
        <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 2.5 }}
            className="bg-white border border-black/10 p-5 rounded-2xl shadow-2xl flex items-center gap-4 group"
        >
            <div className="w-10 h-10 rounded-full bg-[#FF4D00]/10 flex items-center justify-center relative shrink-0">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-[#FF4D00]/20 rounded-full"
                />
                <Eye className="w-5 h-5 text-[#FF4D00]" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D00]">Insight em Real-time</span>
                    <span className="text-[8px] font-mono text-black/30">agora</span>
                </div>
                <p className="text-[11px] font-medium leading-tight text-black/70">
                    Seu cliente <span className="font-bold underline decoration-[#FF4D00]/30 text-black">Daniel M.</span> abriu o projeto <span className="italic font-serif">Vila Madalena</span>.
                </p>
            </div>
        </motion.div>
    </div>
)

const ExplodedProposalView = () => {
    const points = [
        { x: "20%", y: "30%", label: "Orçamento Dinâmico", desc: "O cliente ajusta o escopo e o preço atualiza na hora." },
        { x: "70%", y: "20%", label: "Identidade Visual", desc: "Cores e fontes customizadas para refletir seu escritório." },
        { x: "80%", y: "70%", label: "Fluxo Guiado", desc: "Crie em minutos o que levava horas. Inteligente e prático." },
        { x: "15%", y: "75%", label: "Assinatura Digital", desc: "Aceite instantâneo com registro técnico e conformidade com normas." }
    ]

    return (
        <div className="relative w-full aspect-[16/10] md:aspect-video bg-[#FCFCFC] rounded-[3rem] border border-black/10 overflow-hidden group">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="absolute inset-20 border border-black/[0.05] rounded-2xl flex items-center justify-center">
                <div className="w-3/4 h-2/3 bg-white shadow-2xl rounded-lg border border-black/5 relative overflow-hidden">
                    <div className="h-8 border-b border-black/5 bg-black/[0.02] flex items-center px-4 gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-black/10" />
                        <div className="h-1 w-20 bg-black/5 rounded-full" />
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="h-4 w-1/3 bg-black/10 rounded-full" />
                        <div className="h-32 w-full bg-black/[0.01] border border-dashed border-black/10 rounded-xl" />
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-20 bg-black/[0.02] rounded-xl" />
                            <div className="h-20 bg-black/[0.02] rounded-xl" />
                        </div>
                    </div>
                </div>
            </div>
            {points.map((p, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.2 }}
                    className="absolute"
                    style={{ left: p.x, top: p.y }}
                >
                    <div className="relative flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full bg-[#FF4D00] relative">
                            <div className="absolute inset-0 bg-[#FF4D00] rounded-full animate-ping opacity-40" />
                        </div>
                        <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl border border-black/5 shadow-xl max-w-[180px]">
                            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-1 text-black">{p.label}</h5>
                            <p className="text-[10px] text-black/55 leading-tight italic">{p.desc}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

const HeatmapVisual = () => {
    const zones = [
        { top: "12%", left: "10%", w: "80%", h: "15%", intensity: "high", label: "Orçamento Detalhado", time: "4min 12s" },
        { top: "35%", left: "10%", w: "80%", h: "12%", intensity: "medium", label: "Cronograma", time: "2min 08s" },
        { top: "55%", left: "10%", w: "80%", h: "10%", intensity: "low", label: "Materiais & Acabamentos", time: "1min 32s" },
    ]
    return (
        <div className="relative w-full h-[400px] bg-white rounded-[2.5rem] border border-black/10 overflow-hidden shadow-xl">
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-[12%] left-[10%] right-[10%] space-y-3">
                <div className="h-3 bg-black/[0.08] rounded w-[60%]" />
                <div className="h-2 bg-black/[0.04] rounded w-full" />
            </div>
            <div className="absolute top-[35%] left-[10%] right-[10%] space-y-3">
                <div className="h-3 bg-black/[0.08] rounded w-[45%]" />
                <div className="h-2 bg-black/[0.04] rounded w-full" />
            </div>
            {zones.map((zone, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 * i }}
                    className={`absolute rounded-xl border ${zone.intensity === 'high' ? "bg-[#FF4D00]/20 border-[#FF4D00]/30" : zone.intensity === 'medium' ? "bg-amber-400/15 border-amber-400/25" : "bg-black/[0.04] border-black/[0.06]"}`}
                    style={{ top: zone.top, left: zone.left, width: zone.w, height: zone.h }}
                >
                    <div className="absolute -top-3 left-4 bg-white border border-black/10 px-3 py-1 rounded-full shadow-sm flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${zone.intensity === 'high' ? 'bg-[#FF4D00]' : 'bg-amber-400'}`} />
                        <span className="text-[10px] font-bold text-black/70">{zone.label}</span>
                        <span className="text-[10px] font-mono text-black/45">{zone.time}</span>
                    </div>
                </motion.div>
            ))}
            <div className="absolute top-0 left-0 right-0 bg-[#FAFAFA] border-b border-black/10 px-5 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-black/15 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-black/15 rounded-full" />
                </div>
                <span className="text-[10px] font-mono text-black/50 uppercase tracking-widest">proposta_prj042.live</span>
            </div>
        </div>
    )
}

// --- MAIN PAGE ---

export default function Home() {
    const [mounted, setMounted] = useState(false)
    const [showNotification, setShowNotification] = useState(false)

    useEffect(() => {
        setMounted(true)
        const timer = setTimeout(() => setShowNotification(true), 3500)
        return () => clearTimeout(timer)
    }, [])

    if (!mounted) return null

    return (
        <div className="bg-[#FDFDFD] text-black font-sans selection:bg-[#FF4D00] selection:text-white">
            {/* 1. HERO */}
            <section className="relative min-h-[90vh] flex items-center pt-16 pb-20 overflow-hidden">
                <ArchitecturalRefinementBackground />
                <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <div className="flex items-center gap-4 mb-8">
                            <TypewriterText words={["PRECISÃO_ARQUITETÔNICA", "BAUHAUS_GRID_ATIVO", "PROPOSTA_DINÂMICA"]} />
                            <div className="px-3 py-1 bg-black/5 rounded-full border border-black/5 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#009739]" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-black/50 italic font-mono">Arquiteto 2.0</span>
                            </div>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 text-black">
                            A arquitetura do <br />
                            <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">Fechamento.</span>
                        </h1>
                        <p className="text-lg text-black/60 font-medium leading-relaxed max-w-lg mb-12">
                            Abandone os PDFs estáticos. Crie propostas vivas em minutos com nosso assistente inteligente, orçamentos dinâmicos e aprovação em um clique.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <Link href="/login" className="h-14 px-10 rounded-full bg-black text-white font-bold tracking-tight text-sm hover:bg-[#FF4D00] transition-all shadow-xl shadow-black/10 flex items-center justify-center">
                                Criar Minha Primeira Proposta
                            </Link>
                            <Link href="/blog/proposta-interativa-vs-pdf" className="h-14 px-10 rounded-full border border-black/10 text-black font-semibold tracking-tight text-sm hover:bg-black/5 transition-all flex items-center justify-center">
                                Ver Comparativo Digital
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative">
                        {showNotification && <ToastSimulation />}
                        <WindowStack />
                    </motion.div>
                </div>
            </section>

            {/* 2. CHALLENGE */}
            <div className="max-w-5xl mx-auto px-6 pb-40">
                <FolderContainer title="contexto.desafio.01" path="ARQCLOSE > PAIN > ANALYSIS" stickyOffset={100}>
                    <section className="p-10 md:p-16">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h3 className="text-3xl font-bold tracking-tight mb-8">
                                    O silêncio após o envio do <br />
                                    <span className="text-[#FF4D00] italic font-serif">anexo é prejuízo.</span>
                                </h3>
                                <p className="text-black/50 leading-relaxed mb-10 italic">
                                    Arquitetos perdem tempo formatando PDFs que ninguém lê. O ArqClose transforma seu briefing em uma experiência imersiva que acelera a decisão do cliente.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { l: "Fadiga de PDF", d: "Pinch-zoom em telas mobile destroem sua narrativa de valor." },
                                        { l: "Voo Cego", d: "Enviar e rezar. Você não sabe se ele abriu ou se apenas ignorou." },
                                        { l: "Inércia Contratual", d: "A burocracia de imprimir e assinar esfria o impulso de compra." }
                                    ].map((item, id) => (
                                        <div key={id} className="border-l-2 border-black/5 pl-6 hover:border-[#FF4D00] transition-colors group">
                                            <h4 className="font-bold text-xs uppercase tracking-widest mb-1 group-hover:text-[#FF4D00] transition-colors font-mono">{item.l}</h4>
                                            <p className="text-sm text-black/55 font-medium leading-relaxed italic">{item.d}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <PDFVsLiveComparison />
                        </div>
                    </section>
                </FolderContainer>

                {/* 3. ANATOMY */}
                <FolderContainer title="anatomia.proposta.02" path="ARQCLOSE > BLUEPRINT > FEATURES" stickyOffset={120}>
                    <section className="p-10 md:p-16 text-center">
                        <div className="max-w-2xl mx-auto mb-16">
                            <h3 className="text-4xl font-bold tracking-tight mb-6">
                                A anatomia de uma <br />
                                <span className="text-[#FF4D00] italic font-serif">proposta viva.</span>
                            </h3>
                            <p className="text-black/40 text-lg leading-relaxed">
                                não é apenas um documento. é um ambiente de negócios guiado que elimina a ansiedade de decisão do seu cliente high-ticket.
                            </p>
                        </div>
                        <ExplodedProposalView />
                    </section>
                </FolderContainer>

                {/* 4. ANALYTICS */}
                <FolderContainer title="inteligencia.telemetria.03" path="ARQCLOSE > ANALYTICS > HEATMAP" stickyOffset={140}>
                    <section className="p-10 md:p-16">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <HeatmapVisual />
                            <div>
                                <h3 className="text-3xl font-bold tracking-tight mb-8">
                                    Telemetria de Atenção <br />
                                    <span className="text-[#FF4D00] italic font-serif">em Tempo Real</span>
                                </h3>
                                <p className="text-black/50 leading-relaxed mb-10 italic">
                                    Elimine o "conseguiu olhar?" do seu vocabulário. O ArqClose mapeia exatamente onde os olhos do seu cliente param e o que ele removeu do orçamento.
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-6 bg-black/[0.02] rounded-2xl border border-black/5">
                                        <div className="text-[#FF4D00] font-bold text-3xl mb-1">94%</div>
                                        <p className="text-[10px] uppercase font-bold tracking-widest opacity-50">Transparência percebida</p>
                                    </div>
                                    <div className="p-6 bg-black/[0.02] rounded-2xl border border-black/5">
                                        <div className="text-[#FF4D00] font-bold text-3xl mb-1">+36%</div>
                                        <p className="text-[10px] uppercase font-bold tracking-widest opacity-50">Taxa de Conversão</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </FolderContainer>

                {/* 5. BRAZIL COMPLIANCE */}
                <FolderContainer title="brasil.localização.04" path="ARQCLOSE > COMPLIANCE" stickyOffset={160}>
                    <section className="p-10 md:p-16 bg-black text-white rounded-b-[2rem] relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                                Desenhado para o <br />
                                <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">mercado brasileiro.</span>
                            </h3>
                            <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-2xl">
                                plataformas globais ignoram nossa complexidade. o arqclose nasce com o dna dos projetos, impostos e fluxos do brasil.
                            </p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { i: CreditCard, t: "Pix & Boletos", d: "QR Codes dinâmicos com conciliação automática bancária." },
                                    { i: ShieldCheck, t: "Simples Nacional", d: "Cálculo preciso de impostos baseado em CEP e Fator R." },
                                    { i: Globe, t: "Compliance CAU", d: "Termos e contratos alinhados às normas do conselho." },
                                    { i: Sparkles, t: "Gestão de RT", d: "Transparência total em taxas de especificação e bonificações." }
                                ].map((item, idx) => (
                                    <div key={idx} className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                                        <item.i className="w-6 h-6 text-[#FF4D00] mb-4" />
                                        <h4 className="font-bold text-xs uppercase tracking-widest mb-2 text-white font-mono">{item.t}</h4>
                                        <p className="text-xs text-white/50 leading-relaxed font-medium italic">{item.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </FolderContainer>

                {/* 6. BLOG SILO CLUSTERS */}
                <FolderContainer title="conhecimento.silo.06" path="ARQCLOSE > BLOG > CONTENT_STRATEGY" stickyOffset={180}>
                    <section className="p-10 md:p-16">
                        <div className="text-center mb-16">
                            <h3 className="text-3xl font-bold tracking-tight mb-4">Estratégias de <span className="text-[#FF4D00] italic font-serif">Alta Performance.</span></h3>
                            <p className="text-black/50 text-sm max-w-xl mx-auto">Domine os pilares que sustentam os escritórios de arquitetura mais lucrativos do Brasil.</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { id: "propostas", n: "Propostas", i: FileText, c: "#FF4D00", d: "Crie propostas irresistíveis." },
                                { id: "engenharia", n: "Engenharia", i: Settings, c: "#3B82F6", d: "Estrutural, hidrossanitário e elétrica." },
                                { id: "tecnologia", n: "Tecnologia", i: Cpu, c: "#10B981", d: "IA e inovação na arquitetura." },
                                { id: "marketing", n: "Marketing", i: Megaphone, c: "#059669", d: "Atraia clientes qualificados." }
                            ].map((silo) => (
                                <Link key={silo.id} href={`/blog#${silo.id}`} className="p-6 bg-white border border-black/5 rounded-2xl hover:border-[#FF4D00] hover:shadow-xl hover:shadow-[#FF4D00]/5 transition-all group">
                                    <silo.i className="w-6 h-6 mb-4 group-hover:scale-110 transition-transform" style={{ color: silo.c }} />
                                    <h4 className="font-bold text-sm mb-1">{silo.n}</h4>
                                    <p className="text-[10px] text-black/40 leading-relaxed italic mb-4">{silo.d}</p>
                                    <ArrowRight className="w-4 h-4 text-black/20 group-hover:text-[#FF4D00] transition-colors" />
                                </Link>
                            ))}
                        </div>
                    </section>
                </FolderContainer>

                {/* 7. CTA FINAL */}
                <section className="mt-20">
                    <div className="bg-[#111] rounded-[3rem] p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-black/30">
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 0.5px, transparent 0.5px), linear-gradient(90deg, #fff 0.5px, transparent 0.5px)", backgroundSize: "40px 40px" }} />
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Comece sua nova era comercial <br /><span className="text-[#FF4D00] italic font-serif">hoje mesmo.</span></h2>
                            <p className="text-white/40 mb-12 max-w-lg mx-auto">Teste gratuitamente por 30 dias. Tenha insights de telemetria, aprovação digital e ia assistente em um só lugar.</p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link href="/login" className="px-10 py-5 bg-[#FF4D00] text-white rounded-full font-bold text-sm hover:bg-[#FF6600] transition-colors shadow-2xl shadow-[#FF4D00]/20">
                                    Criar Conta Grátis (30 Dias)
                                </Link>
                                <Link href="/precos" className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-bold text-sm hover:bg-white/10 transition-colors">
                                    Ver Planos e Preços
                                </Link>
                            </div>
                            <p className="text-[10px] text-white/20 mt-8 font-mono tracking-widest uppercase">Sem cartão de crédito · Cancele quando quiser</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}
