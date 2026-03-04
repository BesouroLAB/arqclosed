"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
    Activity,
    DollarSign,
    Users,
    Database,
    ArrowUpRight,
} from "lucide-react"
import { AdminContainer, AdminHeader } from "@/components/admin/shared"
import { NumberCounter } from "@/components/motion/number-counter"

const LOG_DATA = [
    { id: "LOG_01J82", task: "memorial", provider: "bytez", model: "llama-3.1-70b", status: "success", prompt: 842, completion: 1205, cost: "R$ 0,008", time: "2 min atrás" },
    { id: "LOG_01J85", task: "argumento", provider: "openrouter", model: "llama-3.1-405b", status: "success", prompt: 412, completion: 820, cost: "R$ 0,012", time: "15 min atrás" },
    { id: "LOG_01J89", task: "tags", provider: "bytez", model: "llama-3.1-8b", status: "success", prompt: 156, completion: 45, cost: "R$ 0,0001", time: "1h atrás" },
]

export default function AdminPage() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    const goals = {
        solo: { current: 3, target: 20, price: 47 },
        studio: { current: 1, target: 10, price: 197 },
        elite: { current: 0, target: 2, price: 497 },
    }

    const currentRevenue = (goals.solo.current * goals.solo.price) +
        (goals.studio.current * goals.studio.price) +
        (goals.elite.current * goals.elite.price)

    const targetRevenue = (goals.solo.target * goals.solo.price) +
        (goals.studio.target * goals.studio.price) +
        (goals.elite.target * goals.elite.price)

    const totalAICosts = 12.45
    const profitMargin = ((currentRevenue - totalAICosts) / currentRevenue) * 100 || 0

    return (
        <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <AdminHeader system="sistema / rpa_analytics.v1" title="Visão Geral e Metas" />
                <button className="px-5 py-2.5 bg-[#FF4D00] text-white rounded-xl text-sm font-bold tracking-widest uppercase hover:bg-[#E64400] transition-all flex items-center gap-2 shadow-lg shadow-[#FF4D00]/20">
                    <Database className="w-4 h-4" />
                    Sincronizar
                </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-white dark:bg-[#110D09] border border-black/[0.06] dark:border-[#FF4D00]/[0.08] rounded-2xl transition-colors">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold tracking-widest text-emerald-500 uppercase font-mono">Receita Mensal (MRR)</span>
                        <DollarSign className="w-5 h-5 text-emerald-500/40" />
                    </div>
                    <NumberCounter
                        value={currentRevenue}
                        prefix="R$ "
                        decimals={2}
                        delay={0.2}
                        className="text-4xl font-bold tracking-tight text-black dark:text-white"
                    />
                    <div className="mt-4 w-full bg-black/[0.04] dark:bg-white/[0.04] h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(currentRevenue / targetRevenue) * 100}%` }} />
                    </div>
                    <p className="text-xs font-bold text-black/40 dark:text-[#FF4D00]/50 tracking-wider mt-2 font-mono uppercase">
                        Meta: R$ {targetRevenue.toFixed(2)}
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="p-6 bg-white dark:bg-[#110D09] border border-black/[0.06] dark:border-[#FF4D00]/[0.08] rounded-2xl transition-colors">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold tracking-widest text-red-400 uppercase font-mono">Custos Totais de IA</span>
                        <Activity className="w-5 h-5 text-red-500/40" />
                    </div>
                    <NumberCounter
                        value={totalAICosts}
                        prefix="R$ "
                        decimals={2}
                        delay={0.35}
                        className="text-4xl font-bold tracking-tight text-black dark:text-white"
                    />
                    <div className="mt-4 flex items-center gap-3">
                        <span className="text-xs font-bold text-black/40 dark:text-[#FF4D00]/50 tracking-wider font-mono uppercase">Margem:</span>
                        <span className={`text-sm font-bold tracking-wider font-mono ${profitMargin > 70 ? 'text-emerald-500' : 'text-orange-500'}`}>
                            {profitMargin.toFixed(1)}% do MRR
                        </span>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="p-6 bg-white dark:bg-[#110D09] border border-black/[0.06] dark:border-[#FF4D00]/[0.08] rounded-2xl transition-colors">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold tracking-widest text-blue-400 uppercase font-mono">Assinantes Ativos</span>
                        <Users className="w-5 h-5 text-blue-500/40" />
                    </div>
                    <div className="flex items-baseline gap-3">
                        <NumberCounter
                            value={4}
                            delay={0.5}
                            className="text-4xl font-bold tracking-tight text-black dark:text-white"
                        />
                        <span className="text-base text-black/40 dark:text-[#FF4D00]/50 font-mono">/ 32 meta</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold text-black/40 dark:text-[#FF4D00]/50 tracking-wider font-mono uppercase">Operação Estável</span>
                    </div>
                </motion.div>
            </div>

            {/* Metas de Assinaturas */}
            <AdminContainer title="metas_de_conversao.sys">
                <div className="space-y-6">
                    {[
                        { name: "Plano Solo", price: "R$ 47/mês", current: goals.solo.current, target: goals.solo.target, color: "bg-black/80 dark:bg-white/80", textColor: "text-black dark:text-white" },
                        { name: "Plano Studio", price: "R$ 197/mês", current: goals.studio.current, target: goals.studio.target, color: "bg-blue-600", textColor: "text-blue-600 dark:text-blue-400" },
                        { name: "Plano Elite", price: "R$ 497/mês", current: goals.elite.current, target: goals.elite.target, color: "bg-[#FF4D00]", textColor: "text-[#FF4D00]" },
                    ].map(plan => (
                        <div key={plan.name}>
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    <span className={`text-base font-bold ${plan.textColor}`}>{plan.name}</span>
                                    <span className="text-xs font-mono font-bold text-black/30 dark:text-white/30 bg-black/[0.04] dark:bg-[#FF4D00]/[0.03] px-2.5 py-1 rounded">{plan.price}</span>
                                </div>
                                <span className="text-sm font-bold text-black/40 dark:text-white/50">{plan.current} / {plan.target}</span>
                            </div>
                            <div className="w-full bg-black/[0.02] dark:bg-white/[0.02] h-2.5 rounded-full overflow-hidden border border-black/[0.04] dark:border-[#FF4D00]/[0.06]">
                                <div className={`${plan.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${(plan.current / plan.target) * 100}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </AdminContainer>

            {/* Logs Recentes */}
            <AdminContainer title="logs_ia_recentes.stream">
                <div className="overflow-x-auto -mx-5 -my-5">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-black/[0.02] dark:bg-[#110D09] border-b border-black/[0.06] dark:border-[#FF4D00]/[0.06]">
                            <tr>
                                <th className="px-5 py-3.5 text-xs font-bold tracking-widest text-black/40 dark:text-white/40 uppercase font-mono">ID</th>
                                <th className="px-5 py-3.5 text-xs font-bold tracking-widest text-black/40 dark:text-white/40 uppercase font-mono">Provedor</th>
                                <th className="px-5 py-3.5 text-xs font-bold tracking-widest text-black/40 dark:text-white/40 uppercase font-mono">Tokens</th>
                                <th className="px-5 py-3.5 text-xs font-bold tracking-widest text-black/40 dark:text-white/40 uppercase font-mono">Custo</th>
                                <th className="px-5 py-3.5 text-xs font-bold tracking-widest text-black/40 dark:text-white/40 uppercase font-mono">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.04] dark:divide-[#FF4D00]/[0.06]">
                            {LOG_DATA.map((log, i) => (
                                <tr key={i} className="hover:bg-black/[0.01] dark:hover:bg-[#FF4D00]/[0.04] transition-colors group">
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-mono font-bold text-black/60 dark:text-white/60 group-hover:text-black dark:group-hover:text-white transition-colors">{log.id}</span>
                                        <p className="text-xs font-bold text-black/30 dark:text-white/30 uppercase mt-0.5">{log.task}</p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-bold text-black/70 dark:text-white/70 uppercase tracking-tight">{log.provider}</span>
                                        <p className="text-xs font-mono text-white/40 truncate max-w-[140px]">{log.model}</p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1.5 text-sm font-mono font-bold">
                                            <span className="text-white/40">{log.prompt}</span>
                                            <ArrowUpRight className="w-3 h-3 text-white/20" />
                                            <span className="text-white/60">{log.completion}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-bold text-red-500/80">{log.cost}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${log.status === "success" ? "bg-emerald-500" : "bg-red-500"}`} />
                                            <span className="text-xs font-bold uppercase tracking-widest text-white/40">{log.status === "success" ? "sucesso" : "erro"}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </AdminContainer>
        </div>
    )
}
