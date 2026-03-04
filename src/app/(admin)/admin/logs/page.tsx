"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AdminContainer, AdminHeader, StatusBadge } from "@/components/admin/shared"
import { Search, ArrowUpRight, Download } from "lucide-react"

const LOGS = [
    { id: "LOG_01J82", task: "memorial", user: "Tiago Fernandes", provider: "bytez", model: "llama-3.1-70b", status: "success" as const, prompt: 842, completion: 1205, cost: 0.008, time: "28/02/2026 02:15" },
    { id: "LOG_01J85", task: "argumento", user: "Tiago Fernandes", provider: "openrouter", model: "llama-3.1-405b", status: "success" as const, prompt: 412, completion: 820, cost: 0.012, time: "28/02/2026 02:00" },
    { id: "LOG_01J89", task: "tags", user: "Ana Mendes", provider: "bytez", model: "llama-3.1-8b", status: "success" as const, prompt: 156, completion: 45, cost: 0.0001, time: "28/02/2026 01:30" },
    { id: "LOG_01J90", task: "memorial", user: "Carlos Lima", provider: "openrouter", model: "llama-3.1-70b", status: "error" as const, prompt: 980, completion: 0, cost: 0, time: "27/02/2026 23:45" },
    { id: "LOG_01J91", task: "argumento", user: "Ana Mendes", provider: "bytez", model: "llama-3.1-70b", status: "success" as const, prompt: 650, completion: 1100, cost: 0.009, time: "27/02/2026 22:10" },
    { id: "LOG_01J92", task: "diferenciais", user: "Tiago Fernandes", provider: "bytez", model: "llama-3.1-8b", status: "success" as const, prompt: 200, completion: 310, cost: 0.002, time: "27/02/2026 21:00" },
    { id: "LOG_01J93", task: "memorial", user: "Carlos Lima", provider: "openrouter", model: "llama-3.1-405b", status: "success" as const, prompt: 1200, completion: 2100, cost: 0.025, time: "27/02/2026 19:30" },
    { id: "LOG_01J94", task: "tags", user: "Ana Mendes", provider: "bytez", model: "llama-3.1-8b", status: "success" as const, prompt: 180, completion: 60, cost: 0.0002, time: "27/02/2026 18:15" },
]

export default function AdminLogsPage() {
    const [filterProvider, setFilterProvider] = useState("todos")
    const [filterStatus, setFilterStatus] = useState("todos")
    const [searchQuery, setSearchQuery] = useState("")

    const filtered = LOGS.filter(log => {
        if (filterProvider !== "todos" && log.provider !== filterProvider) return false
        if (filterStatus !== "todos" && log.status !== filterStatus) return false
        if (searchQuery && !log.id.toLowerCase().includes(searchQuery.toLowerCase()) && !log.task.toLowerCase().includes(searchQuery.toLowerCase()) && !log.user.toLowerCase().includes(searchQuery.toLowerCase())) return false
        return true
    })

    const totalTokens = filtered.reduce((s, l) => s + l.prompt + l.completion, 0)
    const totalCost = filtered.reduce((s, l) => s + l.cost, 0)
    const errorRate = (filtered.filter(l => l.status === "error").length / filtered.length * 100) || 0

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <AdminHeader system="sistema / ai_log_stream.v1" title="Logs de IA" />
                <button className="px-5 py-2.5 bg-[#FF4D00]/[0.06] border border-[#FF4D00]/[0.10] rounded-xl text-sm font-bold tracking-widest text-white/60 uppercase hover:bg-[#FF4D00]/[0.12] transition-all flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Exportar CSV
                </button>
            </div>

            {/* Métricas */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: "Total de Requisições", value: filtered.length },
                    { label: "Tokens Consumidos", value: totalTokens.toLocaleString("pt-BR") },
                    { label: "Taxa de Erro", value: `${errorRate.toFixed(1)}%`, isError: errorRate > 10 },
                ].map((m, i) => (
                    <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                        <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">{m.label}</span>
                        <p className={`text-3xl font-bold mt-2 ${"isError" in m && m.isError ? "text-red-500" : "text-white"}`}>{m.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Filtros */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-xl px-4 py-3 flex-1 max-w-md">
                    <Search className="w-5 h-5 text-white/30" />
                    <input
                        type="text"
                        placeholder="Buscar por ID, tarefa ou usuário..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent text-sm font-bold text-white placeholder:text-white/30 outline-none w-full tracking-tight"
                    />
                </div>
                <select value={filterProvider} onChange={(e) => setFilterProvider(e.target.value)}
                    className="bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-xl px-4 py-3 text-sm font-bold text-white/60 outline-none cursor-pointer">
                    <option value="todos">Todos Provedores</option>
                    <option value="bytez">Bytez</option>
                    <option value="openrouter">OpenRouter</option>
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-xl px-4 py-3 text-sm font-bold text-white/60 outline-none cursor-pointer">
                    <option value="todos">Todos Status</option>
                    <option value="success">Sucesso</option>
                    <option value="error">Erro</option>
                </select>
            </div>

            {/* Tabela */}
            <AdminContainer title="registro_completo.stream">
                <div className="overflow-x-auto -mx-5 -my-5">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#110D09] border-b border-[#FF4D00]/[0.08]">
                            <tr>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">ID</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Usuário</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Provedor</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Tokens</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Custo</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Status</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Quando</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#FF4D00]/[0.06]">
                            {filtered.map((log, i) => (
                                <motion.tr key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                                    className="hover:bg-[#FF4D00]/[0.04] transition-colors group">
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-mono font-bold text-white/60 group-hover:text-white transition-colors">{log.id}</span>
                                        <p className="text-xs font-bold text-white/30 uppercase mt-0.5">{log.task}</p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-bold text-white/60">{log.user}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-bold text-white/70 uppercase">{log.provider}</span>
                                        <p className="text-xs font-mono text-white/40">{log.model}</p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1.5 text-sm font-mono font-bold">
                                            <span className="text-white/40">{log.prompt}</span>
                                            <ArrowUpRight className="w-3 h-3 text-white/20" />
                                            <span className="text-white/60">{log.completion}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-bold text-red-500/80">R$ {log.cost.toFixed(4)}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <StatusBadge status={log.status} />
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-mono text-white/40">{log.time}</span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </AdminContainer>

            <div className="flex items-center justify-between text-xs font-mono text-white/30 tracking-widest uppercase">
                <span>Custo total filtrado: R$ {totalCost.toFixed(4)}</span>
                <span>{filtered.length} registros</span>
            </div>
        </div>
    )
}
