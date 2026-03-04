"use client"

import { motion } from "framer-motion"
import { AdminContainer, AdminHeader } from "@/components/admin/shared"
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, AlertTriangle } from "lucide-react"

const MONTHS = ["Set", "Out", "Nov", "Dez", "Jan", "Fev"]
const REVENUE_DATA = [0, 0, 47, 244, 438, 338]
const COST_DATA = [0, 0, 0.5, 3.2, 8.7, 12.45]

const PLAN_BREAKDOWN = [
    { name: "Solo", price: 47, subscribers: 3, revenue: 141, color: "bg-white/60" },
    { name: "Studio", price: 197, subscribers: 1, revenue: 197, color: "bg-blue-500" },
    { name: "Elite", price: 497, subscribers: 0, revenue: 0, color: "bg-[#FF4D00]" },
]

export default function BillingPage() {
    const currentRevenue = PLAN_BREAKDOWN.reduce((s, p) => s + p.revenue, 0)
    const currentCost = COST_DATA[COST_DATA.length - 1]
    const profit = currentRevenue - currentCost
    const margin = currentRevenue > 0 ? (profit / currentRevenue) * 100 : 0
    const costPerUser = PLAN_BREAKDOWN.reduce((s, p) => s + p.subscribers, 0) > 0
        ? currentCost / PLAN_BREAKDOWN.reduce((s, p) => s + p.subscribers, 0)
        : 0
    const maxBar = Math.max(...REVENUE_DATA, ...COST_DATA, 1)

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <AdminHeader system="sistema / faturamento.v1" title="Faturamento & Custos" />

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "MRR Atual", value: `R$ ${currentRevenue.toFixed(2)}`, sub: "receita recorrente mensal", color: "text-emerald-500", icon: TrendingUp },
                    { label: "Custos IA", value: `R$ ${currentCost.toFixed(2)}`, sub: "gasto com provedores", color: "text-red-400", icon: TrendingDown },
                    { label: "Lucro Líquido", value: `R$ ${profit.toFixed(2)}`, sub: `margem ${margin.toFixed(1)}%`, color: margin > 70 ? "text-emerald-500" : "text-orange-500", icon: DollarSign },
                    { label: "Custo/Usuário", value: `R$ ${costPerUser.toFixed(2)}`, sub: "custo médio por assinante", color: "text-blue-400", icon: ArrowUpRight },
                ].map((kpi, i) => (
                    <motion.div key={kpi.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">{kpi.label}</span>
                            <kpi.icon className={`w-5 h-5 ${kpi.color} opacity-40`} />
                        </div>
                        <p className={`text-3xl font-bold tracking-tight ${kpi.color}`}>{kpi.value}</p>
                        <p className="text-xs font-mono text-white/30 mt-1.5 uppercase tracking-wider">{kpi.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Gráfico MRR vs Custos */}
            <AdminContainer title="mrr_vs_custos.graph">
                <div className="space-y-4">
                    <div className="flex items-center gap-6 mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-2 rounded-full bg-emerald-500" />
                            <span className="text-sm font-bold text-white/40 tracking-wider uppercase font-mono">Receita</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-2 rounded-full bg-red-500" />
                            <span className="text-sm font-bold text-white/40 tracking-wider uppercase font-mono">Custos IA</span>
                        </div>
                    </div>
                    <div className="flex items-end gap-4 h-52">
                        {MONTHS.map((month, i) => (
                            <div key={month} className="flex-1 flex flex-col items-center gap-2">
                                <div className="w-full flex gap-1 items-end h-44">
                                    <motion.div initial={{ height: 0 }} animate={{ height: `${(REVENUE_DATA[i] / maxBar) * 100}%` }}
                                        transition={{ delay: i * 0.1, duration: 0.6 }}
                                        className="flex-1 bg-emerald-500/60 rounded-t-md min-h-[2px]" />
                                    <motion.div initial={{ height: 0 }} animate={{ height: `${(COST_DATA[i] / maxBar) * 100}%` }}
                                        transition={{ delay: i * 0.1 + 0.05, duration: 0.6 }}
                                        className="flex-1 bg-red-500/60 rounded-t-md min-h-[2px]" />
                                </div>
                                <span className="text-sm font-bold text-white/40 font-mono">{month}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </AdminContainer>

            {/* Breakdown por Plano */}
            <AdminContainer title="receita_por_plano.breakdown">
                <div className="space-y-5">
                    {PLAN_BREAKDOWN.map((plan) => (
                        <div key={plan.name}>
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${plan.color}`} />
                                    <span className="text-base font-bold text-white">{plan.name}</span>
                                    <span className="text-xs font-mono font-bold text-white/30 bg-[#FF4D00]/[0.06] px-2.5 py-1 rounded">R$ {plan.price}/mês</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-mono text-white/40">{plan.subscribers} assinantes</span>
                                    <span className="text-base font-bold text-white">R$ {plan.revenue.toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="w-full bg-white/[0.02] h-2 rounded-full overflow-hidden border border-[#FF4D00]/[0.06]">
                                <div className={`${plan.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${currentRevenue > 0 ? (plan.revenue / currentRevenue) * 100 : 0}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </AdminContainer>

            {/* Alerta */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className={`p-5 rounded-2xl border flex items-start gap-4 ${margin > 80 ? "bg-emerald-500/5 border-emerald-500/20"
                    : margin > 50 ? "bg-orange-500/5 border-orange-500/20"
                        : "bg-red-500/5 border-red-500/20"
                    }`}>
                <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${margin > 80 ? "text-emerald-500" : margin > 50 ? "text-orange-500" : "text-red-500"}`} />
                <div>
                    <p className="text-base font-bold text-white mb-1">
                        {margin > 80 ? "Operação Saudável" : margin > 50 ? "Atenção: Margem Moderada" : "Alerta: Margem Baixa"}
                    </p>
                    <p className="text-sm text-white/50 leading-relaxed">
                        {margin > 80
                            ? `A margem de ${margin.toFixed(1)}% indica custos de IA bem controlados. Continue monitorando conforme a base cresce.`
                            : margin > 50
                                ? `A margem de ${margin.toFixed(1)}% precisa de atenção. Considere otimizar modelos ou ajustar preços.`
                                : `A margem de ${margin.toFixed(1)}% está crítica. Reduza custos (modelos menores, caching) ou aumente preços.`
                        }
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
