"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FolderContainer } from "@/components/ui/folder-container"
import { NumberCounter } from "@/components/motion/number-counter"
import {
    TrendingUp,
    Eye,
    Clock,
    CheckCircle,
    FileText,
    Flame,
    ArrowUpRight,
} from "lucide-react"

const weeklyData = [
    { day: "Seg", views: 12, height: 48 },
    { day: "Ter", views: 28, height: 85 },
    { day: "Qua", views: 19, height: 62 },
    { day: "Qui", views: 35, height: 100 },
    { day: "Sex", views: 24, height: 72 },
    { day: "Sáb", views: 8, height: 30 },
    { day: "Dom", views: 5, height: 20 },
]

const funnelSteps = [
    { label: "Enviadas", value: 48, width: "100%", color: "bg-black/[0.05]", textColor: "text-black/40" },
    { label: "Abertas", value: 41, width: "85%", color: "bg-black/[0.10]", textColor: "text-black/60" },
    { label: "Lidas (+2min)", value: 28, width: "58%", color: "bg-[#FF4D00]/20", textColor: "text-[#FF4D00]" },
    { label: "Aceitas", value: 12, width: "25%", color: "bg-emerald-500/20", textColor: "text-emerald-700" },
]

const rankingPropostas = [
    { name: "Cobertura Pinheiros", views: 23, time: "12min 04s", conversao: true },
    { name: "Residência Vila Madalena", views: 14, time: "8min 32s", conversao: false },
    { name: "Casa de Campo Atibaia", views: 18, time: "9min 41s", conversao: true },
    { name: "Reforma Moema", views: 3, time: "2min 10s", conversao: false },
]

const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function AnalyticsPage() {
    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])
    if (!mounted) return null

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm tracking-widest text-black/60 uppercase">
                        inteligência / analytics.engine
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-black">
                    Analytics
                </h1>
                <p className="text-base text-black/70 font-medium mt-1">
                    Período: <span className="text-black font-bold">Últimos 30 dias</span>
                </p>
            </motion.div>

            {/* KPI Summary */}
            <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Taxa de Conversão", numValue: 25, suffix: "%", change: "+4.2%", icon: TrendingUp, accent: true },
                    { label: "Visualizações", numValue: 156, suffix: "", change: "+18 esta semana", icon: Eye, accent: false },
                    { label: "Tempo Médio Leitura", numValue: 6.7, suffix: "min", decimals: 1, change: "↑ 1min 20s", icon: Clock, accent: false },
                    { label: "Pipeline de Receita", numValue: 198, prefix: "R$ ", suffix: "K", change: "12 propostas ativas", icon: FileText, accent: false },
                ].map((kpi, i) => (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        className={`p-6 rounded-2xl border transition-all ${kpi.accent
                            ? "bg-white border-[#FF4D00]/20 shadow-xl shadow-[#FF4D00]/5"
                            : "bg-white border-black/[0.08]"
                            }`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.accent ? "bg-[#FF4D00]/10 border border-[#FF4D00]/20" : "bg-black/[0.04] border border-black/[0.06]"}`}>
                                <kpi.icon className={`w-4 h-4 ${kpi.accent ? "text-[#FF4D00]" : "text-black/50"}`} />
                            </div>
                        </div>
                        <div className="font-bold text-3xl tracking-tight mb-1 text-black">
                            <NumberCounter
                                value={kpi.numValue}
                                prefix={(kpi as any).prefix || ""}
                                suffix={kpi.suffix}
                                decimals={(kpi as any).decimals || 0}
                                delay={0.2 + i * 0.12}
                            />
                        </div>
                        <p className="text-sm font-bold uppercase tracking-widest text-black/60">
                            {kpi.label}
                        </p>
                        <p className="text-sm font-mono mt-2 text-black/50">
                            {kpi.change}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            {/* Two column: Chart + Funnel */}
            <div className="grid lg:grid-cols-[1.4fr,1fr] gap-6">
                {/* Weekly activity chart */}
                <FolderContainer title="atividade.semanal" path="ARQCLOSE > ANALYTICS > VIEWS" containerClassName="!mb-0">
                    <div className="p-8">
                        <div className="flex items-end justify-between gap-3 h-48">
                            {weeklyData.map((d, i) => (
                                <motion.div
                                    key={i}
                                    className="flex-1 flex flex-col items-center gap-2"
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ delay: 0.1 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ transformOrigin: "bottom" }}
                                >
                                    <span className="text-sm font-mono text-black/60">{d.views}</span>
                                    <div
                                        className={`w-full rounded-lg transition-colors ${d.height === 100 ? "bg-[#FF4D00]" : "bg-black/[0.10] hover:bg-black/25"
                                            }`}
                                        style={{ height: `${d.height}%` }}
                                    />
                                    <span className="text-sm font-bold text-black/60 uppercase tracking-wider">{d.day}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </FolderContainer>

                {/* Conversion funnel */}
                <FolderContainer title="funil.conversão" path="PIPELINE > FUNNEL" containerClassName="!mb-0">
                    <div className="p-8 space-y-5">
                        {funnelSteps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 * i, duration: 0.5 }}
                            >
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${step.textColor}`}>
                                        {step.label}
                                    </span>
                                    <span className={`text-sm font-bold font-mono ${step.textColor}`}>{step.value}</span>
                                </div>
                                <div className="h-8 bg-black/[0.02] rounded-lg overflow-hidden border border-black/[0.04]">
                                    <motion.div
                                        className={`h-full ${step.color} rounded-lg`}
                                        initial={{ width: 0 }}
                                        animate={{ width: step.width }}
                                        transition={{ delay: 0.2 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </FolderContainer>
            </div>

            {/* Two column: Top proposals + Heatmap */}
            <div className="grid lg:grid-cols-[1fr,1fr] gap-6">
                {/* Top rankingPropostas ranking */}
                <FolderContainer title="ranking.propostas" path="ARQCLOSE > TOP > ENGAGEMENT" containerClassName="!mb-0">
                    <div className="divide-y divide-black/[0.06]">
                        {rankingPropostas.map((prop, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i }}
                                className="flex items-center gap-4 px-6 py-4 hover:bg-black/[0.015] transition-colors group cursor-pointer"
                            >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-[#FF4D00] text-white" : "bg-black/[0.05] text-black/50"}`}>
                                    {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold tracking-tight truncate group-hover:text-[#FF4D00] transition-colors">
                                        {prop.name}
                                    </p>
                                    <div className="flex items-center gap-3 mt-0.5">
                                        <span className="text-sm font-mono text-black/55">{prop.views} views</span>
                                        <span className="text-sm font-mono text-black/55">{prop.time}</span>
                                    </div>
                                </div>
                                {prop.conversao && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-500/10 rounded-full text-[11px] font-bold text-emerald-700 tracking-wider uppercase">
                                        <CheckCircle className="w-3 h-3" />
                                        Aceita
                                    </span>
                                )}
                                <ArrowUpRight className="w-4 h-4 text-black/40 group-hover:text-[#FF4D00] transition-colors shrink-0" />
                            </motion.div>
                        ))}
                    </div>
                </FolderContainer>

                {/* Heatmap placeholder */}
                <FolderContainer title="telemetria.atenção" path="ARQCLOSE > HEATMAP > LIVE" containerClassName="!mb-0">
                    <div className="relative h-[280px] bg-black rounded-b-[2.5rem] overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

                        <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 left-1/3 w-32 h-32 bg-red-500 rounded-full blur-[60px]" />
                        <motion.div animate={{ opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-yellow-400 rounded-full blur-[70px]" />
                        <motion.div animate={{ opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} className="absolute top-1/2 left-1/2 w-24 h-24 bg-orange-500 rounded-full blur-[50px]" />

                        <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black via-black/30 to-transparent">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-1.5 bg-white/10 backdrop-blur-md rounded-lg">
                                    <Flame className="w-4 h-4 text-[#FF4D00]" />
                                </div>
                                <h4 className="text-white font-bold text-sm tracking-tight">Mapa de Atenção</h4>
                            </div>
                            <p className="text-white/50 text-xs leading-relaxed max-w-xs">
                                Visualize onde seus clientes passam mais tempo em cada proposta.
                            </p>
                        </div>

                        <div className="absolute top-4 right-4 space-y-1.5">
                            <div className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                <span className="text-xs font-mono text-white/70 tracking-widest uppercase">custos</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                                <span className="text-xs font-mono text-white/70 tracking-widest uppercase">cronograma</span>
                            </div>
                        </div>
                    </div>
                </FolderContainer>
            </div>

            <div className="h-10" />
        </div>
    )
}
