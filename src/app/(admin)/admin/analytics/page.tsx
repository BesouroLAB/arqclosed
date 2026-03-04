"use client"

import { motion } from "framer-motion"
import { AdminContainer, AdminHeader } from "@/components/admin/shared"
import { TrendingUp, Layers, Cpu, Target } from "lucide-react"

const DAILY_CALLS = [
    { day: "Seg", calls: 12 },
    { day: "Ter", calls: 8 },
    { day: "Qua", calls: 15 },
    { day: "Qui", calls: 22 },
    { day: "Sex", calls: 18 },
    { day: "Sáb", calls: 5 },
    { day: "Dom", calls: 3 },
]

const WEEKLY_PROPOSALS = [
    { week: "Sem 1", count: 4 },
    { week: "Sem 2", count: 6 },
    { week: "Sem 3", count: 8 },
    { week: "Sem 4", count: 11 },
]

const AI_FUNCTIONS = [
    { name: "Memorial Descritivo", calls: 45, percentage: 42 },
    { name: "Argumento de Venda", calls: 32, percentage: 30 },
    { name: "Diferenciais", calls: 18, percentage: 17 },
    { name: "Tags / Resumo", calls: 12, percentage: 11 },
]

export default function AnalyticsPage() {
    const maxCalls = Math.max(...DAILY_CALLS.map(d => d.calls), 1)
    const maxProposals = Math.max(...WEEKLY_PROPOSALS.map(w => w.count), 1)
    const totalProposals = 29
    const acceptedProposals = 12
    const conversionRate = (acceptedProposals / totalProposals * 100)

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <AdminHeader system="sistema / analytics_engine.v1" title="Analytics" />

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Chamadas IA (7d)", value: DAILY_CALLS.reduce((s, d) => s + d.calls, 0), icon: Cpu, color: "text-blue-400" },
                    { label: "Propostas (Mês)", value: totalProposals, icon: Layers, color: "text-white" },
                    { label: "Aceitas", value: acceptedProposals, icon: Target, color: "text-emerald-500" },
                    { label: "Taxa Conversão", value: `${conversionRate.toFixed(1)}%`, icon: TrendingUp, color: conversionRate > 30 ? "text-emerald-500" : "text-orange-500" },
                ].map((kpi, i) => (
                    <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">{kpi.label}</span>
                            <kpi.icon className={`w-5 h-5 ${kpi.color} opacity-40`} />
                        </div>
                        <p className={`text-3xl font-bold tracking-tight ${kpi.color}`}>{kpi.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Chamadas IA por Dia */}
            <AdminContainer title="chamadas_ia_7_dias.graph">
                <div className="flex items-end gap-4 h-52">
                    {DAILY_CALLS.map((d, i) => (
                        <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                            <span className="text-sm font-bold text-white/60">{d.calls}</span>
                            <div className="w-full flex items-end h-40">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${(d.calls / maxCalls) * 100}%` }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    className="w-full bg-blue-500/50 rounded-t-lg hover:bg-blue-500/70 transition-colors"
                                />
                            </div>
                            <span className="text-sm font-bold text-white/40 font-mono">{d.day}</span>
                        </div>
                    ))}
                </div>
            </AdminContainer>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Propostas por Semana */}
                <AdminContainer title="propostas_por_semana.graph">
                    <div className="flex items-end gap-4 h-40">
                        {WEEKLY_PROPOSALS.map((w, i) => (
                            <div key={w.week} className="flex-1 flex flex-col items-center gap-2">
                                <span className="text-sm font-bold text-white/60">{w.count}</span>
                                <div className="w-full flex items-end h-28">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${(w.count / maxProposals) * 100}%` }}
                                        transition={{ delay: i * 0.15, duration: 0.6 }}
                                        className="w-full bg-white/20 rounded-t-lg hover:bg-white/30 transition-colors"
                                    />
                                </div>
                                <span className="text-xs font-bold text-white/40 font-mono">{w.week}</span>
                            </div>
                        ))}
                    </div>
                </AdminContainer>

                {/* Funções IA mais usadas */}
                <AdminContainer title="funcoes_ia_mais_usadas.rank">
                    <div className="space-y-5">
                        {AI_FUNCTIONS.map((fn, i) => (
                            <div key={fn.name}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold text-white">{fn.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-mono text-white/50">{fn.calls} chamadas</span>
                                        <span className="text-sm font-bold text-white/40">{fn.percentage}%</span>
                                    </div>
                                </div>
                                <div className="w-full bg-white/[0.02] h-2 rounded-full overflow-hidden border border-[#FF4D00]/[0.06]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${fn.percentage}%` }}
                                        transition={{ delay: i * 0.1, duration: 0.8 }}
                                        className={`h-full rounded-full ${i === 0 ? "bg-[#FF4D00]" : "bg-white/30"}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </AdminContainer>
            </div>
        </div>
    )
}
