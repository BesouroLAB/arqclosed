"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FolderContainer } from "@/components/ui/folder-container"
import { NumberCounter } from "@/components/motion/number-counter"
import {
    Zap,
    Eye,
    Clock,
    CheckCircle,
    TrendingUp,
    ArrowUpRight,
    FileText,
    Plus,
    BarChart3,
    ChevronRight,
    ExternalLink,
    Flame,
} from "lucide-react"
import Link from "next/link"

// Mock data
const mockPropostas = [
    {
        id: "PRJ-042",
        name: "Residência Vila Madalena",
        client: "Daniel Moreira",
        status: "viewed",
        lastActivity: "Há 2h",
        views: 14,
        timeSpent: "8min 32s",
        value: "R$ 28.500",
        cover: "/propostas/vila-madalena.png",
    },
    {
        id: "PRJ-038",
        name: "Studio Itaim",
        client: "Carolina Vaz",
        status: "sent",
        lastActivity: "Há 5h",
        views: 0,
        timeSpent: "—",
        value: "R$ 15.800",
        cover: "/propostas/studio-itaim.png",
    },
    {
        id: "PRJ-035",
        name: "Cobertura Pinheiros",
        client: "Ricardo Lima",
        status: "accepted",
        lastActivity: "1 dia",
        views: 23,
        timeSpent: "12min 04s",
        value: "R$ 38.000",
        cover: "/propostas/cobertura-pinheiros.png",
    },
    {
        id: "PRJ-031",
        name: "Loft Jardins",
        client: "Fernanda Torres",
        status: "expired",
        lastActivity: "3 dias",
        views: 2,
        timeSpent: "1min 15s",
        value: "R$ 8.500",
        cover: "/propostas/loft-jardins.png",
    },
]

const mockTimeline = [
    {
        type: "view",
        text: "Daniel M. visualizou Residência Vila Madalena",
        detail: "Seção: Orçamento detalhado · 4min 12s",
        time: "14:32",
        icon: Eye,
    },
    {
        type: "accept",
        text: "Ricardo Lima aceitou Cobertura Pinheiros",
        detail: "Assinatura digital confirmada",
        time: "11:08",
        icon: CheckCircle,
    },
    {
        type: "hotzone",
        text: "Zona quente detectada em PRJ-042",
        detail: "Tempo anormal em 'Cronograma de Execução'",
        time: "10:55",
        icon: Flame,
    },
    {
        type: "view",
        text: "Carolina V. abriu o link de Studio Itaim",
        detail: "Primeira abertura · Dispositivo: iPhone 15",
        time: "09:20",
        icon: Eye,
    },
]

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
    viewed: { label: "Visualizada", color: "text-blue-600", bg: "bg-blue-500/10" },
    sent: { label: "Enviada", color: "text-black/40", bg: "bg-black/[0.04]" },
    accepted: { label: "Aceita", color: "text-emerald-600", bg: "bg-emerald-500/10" },
    expired: { label: "Expirada", color: "text-red-500/60", bg: "bg-red-500/5" },
}

const stagger = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 },
    },
}

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function DashboardPage() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="max-w-6xl mx-auto space-y-10">
            {/* Header greeting */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm tracking-widest text-black/60 uppercase">
                        painel_controle / dashboard.v0.1
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-black mb-2">
                    Bom dia,{" "}
                    <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">
                        Tiago.
                    </span>
                </h1>
                <p className="text-base text-black/70 font-medium">
                    Você tem <span className="text-black font-bold">3 propostas ativas</span> e{" "}
                    <span className="text-[#FF4D00] font-bold">1 aceite pendente</span> hoje.
                </p>
            </motion.div>

            {/* KPI Row */}
            <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
                {[
                    {
                        label: "Propostas Ativas",
                        numValue: 12,
                        suffix: "",
                        change: "+3 esta semana",
                        icon: FileText,
                        accent: false,
                    },
                    {
                        label: "Taxa de Abertura",
                        numValue: 87,
                        suffix: "%",
                        change: "+12% vs mês anterior",
                        icon: Eye,
                        accent: true,
                    },
                    {
                        label: "Tempo Médio",
                        numValue: 6.7,
                        suffix: "min",
                        decimals: 1,
                        change: "Zona de Alta Retenção",
                        icon: Clock,
                        accent: false,
                    },
                    {
                        label: "Conversão",
                        numValue: 42,
                        suffix: "%",
                        change: "+R$ 12.4k este mês",
                        icon: Zap,
                        accent: true,
                    },
                ].map((kpi, i) => (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        className="p-6 bg-white border border-black/[0.08] rounded-3xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                    >
                        {/* Interactive scan line */}
                        <motion.div
                            animate={{ y: ["-100%", "300%"] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                            className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-black/[0.02] to-transparent pointer-events-none"
                        />

                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <span className="text-[11px] font-bold tracking-[0.15em] text-black/50 uppercase font-mono group-hover:text-black transition-colors duration-500">
                                {kpi.label}
                            </span>
                            <kpi.icon className={`w-4 h-4 ${kpi.accent ? "text-[#FF4D00]" : "text-black/20"}`} />
                        </div>
                        <div className="flex items-baseline gap-1 relative z-10">
                            <NumberCounter
                                value={kpi.numValue}
                                suffix={kpi.suffix}
                                decimals={(kpi as any).decimals || 0}
                                delay={0.3 + i * 0.15}
                                className="text-3xl font-bold tracking-tight text-black"
                            />
                        </div>
                        <p className={`text-[11px] font-bold mt-2 font-mono tracking-wider ${kpi.accent ? "text-[#FF4D00]/70" : "text-black/40"}`}>
                            {kpi.change}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            {/* Two-column: Proposals + Activity */}
            <div className="grid lg:grid-cols-[1.6fr,1fr] gap-6">
                {/* Proposals list */}
                <FolderContainer
                    title="propostas.recentes"
                    path="ARQCLOSE > PIPELINE > ACTIVE"
                    containerClassName="!mb-0"
                >
                    <div className="divide-y divide-black/[0.04]">
                        {mockPropostas.map((prop, i) => (
                            <Link key={prop.id} href={`/propostas/${prop.id}`}>
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                                    className="flex items-center gap-3 lg:gap-4 px-4 lg:px-6 py-4 hover:bg-black/[0.015] transition-colors cursor-pointer group"
                                >
                                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-black/5 shrink-0 relative">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                            style={{ backgroundImage: `url(${prop.cover})` }}
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold tracking-tight group-hover:text-[#FF4D00] transition-colors truncate">
                                            {prop.name}
                                        </p>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <p className="text-sm font-mono text-black/55 tracking-wider truncate">
                                                <motion.span
                                                    animate={{ opacity: [1, 0.5, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                >
                                                    {prop.id}
                                                </motion.span>
                                                <span className="mx-1.5">·</span>
                                                {prop.client} <span className="mx-1.5">·</span> {prop.value}
                                            </p>
                                            <motion.span
                                                animate={{ opacity: [0, 1, 0] }}
                                                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                                                className="w-1.5 h-3 bg-[#FF4D00]/40 rounded-sm inline-block mb-0.5"
                                            />
                                        </div>
                                    </div>
                                    <span
                                        className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase shrink-0 ${statusConfig[prop.status].bg} ${statusConfig[prop.status].color}`}
                                    >
                                        <span className="w-1 h-1 rounded-full bg-current" />
                                        {statusConfig[prop.status].label}
                                    </span>
                                    <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                                        <Eye className="w-3.5 h-3.5 text-black/50" />
                                        <span className="text-sm font-mono text-black/60">
                                            {prop.views}
                                        </span>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-black/40 group-hover:text-[#FF4D00] transition-colors shrink-0" />
                                </motion.div>
                            </Link>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="px-4 lg:px-8 py-4 border-t border-black/[0.04] flex items-center justify-between">
                        <p className="text-sm font-mono text-black/50 uppercase tracking-widest">
                            mostrando 4 de 12 propostas
                        </p>
                        <button className="flex items-center gap-1 text-sm font-bold text-black/60 hover:text-[#FF4D00] transition-colors uppercase tracking-wider">
                            Ver todas
                            <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </FolderContainer>

                {/* Activity timeline */}
                <FolderContainer
                    title="atividade.log"
                    path="REAL-TIME"
                    containerClassName="!mb-0"
                >
                    <div className="p-6 space-y-1">
                        {mockTimeline.map((event, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 * i, duration: 0.4 }}
                                className="flex gap-4 p-4 rounded-xl hover:bg-black/[0.015] transition-colors group cursor-default"
                            >
                                <div
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${event.type === "accept"
                                        ? "bg-emerald-500/10"
                                        : event.type === "hotzone"
                                            ? "bg-[#FF4D00]/10"
                                            : "bg-black/[0.04]"
                                        }`}
                                >
                                    <event.icon
                                        className={`w-4 h-4 ${event.type === "accept"
                                            ? "text-emerald-500"
                                            : event.type === "hotzone"
                                                ? "text-[#FF4D00]"
                                                : "text-black/50"
                                            }`}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold tracking-tight text-black/80 group-hover:text-black transition-colors">
                                        {event.text}
                                    </p>
                                    <p className="text-sm text-black/55 font-medium mt-0.5 italic">
                                        {event.detail}
                                    </p>
                                </div>
                                <span className="text-sm font-mono text-black/50 tracking-widest shrink-0 mt-1">
                                    {event.time}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 border-t border-black/[0.04]">
                        <button className="flex items-center gap-1 text-sm font-bold text-black/60 hover:text-[#FF4D00] transition-colors uppercase tracking-wider w-full justify-center">
                            Ver histórico completo
                            <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </FolderContainer>
            </div>

            {/* Quick actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4"
            >
                <button className="group flex items-center gap-6 p-8 rounded-[2rem] border-2 border-dashed border-black/10 hover:border-[#FF4D00]/40 hover:bg-[#FF4D00]/[0.02] transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center group-hover:bg-[#FF4D00] transition-colors shadow-xl">
                        <Plus className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                        <h4 className="font-bold text-sm tracking-tight group-hover:text-[#FF4D00] transition-colors">
                            Nova Proposta
                        </h4>
                        <p className="text-xs text-black/50 font-medium mt-1">
                            Criar proposta interativa do zero ou usar template
                        </p>
                    </div>
                </button>

                <button className="group flex items-center gap-6 p-8 rounded-[2rem] border-2 border-dashed border-black/10 hover:border-black/30 hover:bg-black/[0.01] transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                        <BarChart3 className="w-6 h-6 text-black/30 group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-left">
                        <h4 className="font-bold text-sm tracking-tight">
                            Ver Analytics Completo
                        </h4>
                        <p className="text-xs text-black/50 font-medium mt-1">
                            Heatmaps, telemetria e métricas de conversão
                        </p>
                    </div>
                </button>
            </motion.div>

            {/* Bottom spacer */}
            <div className="h-10" />
        </div >
    )
}
