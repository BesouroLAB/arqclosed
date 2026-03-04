"use client"

import { motion } from "framer-motion"
import { AdminContainer, AdminHeader, StatusBadge } from "@/components/admin/shared"
import { Database, HardDrive, Globe, RefreshCw } from "lucide-react"

const TABLES = [
    { name: "profiles", rows: 5, size: "48 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
    { name: "plans", rows: 3, size: "12 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
    { name: "clients", rows: 0, size: "8 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
    { name: "proposals", rows: 0, size: "16 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
    { name: "proposal_items", rows: 0, size: "8 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
    { name: "ai_logs", rows: 8, size: "32 KB", rls: true, lastUpdate: "28/02/2026 02:32" },
]

export default function DatabasePage() {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <AdminHeader system="sistema / database_monitor.v1" title="Banco de Dados" />
                <button className="px-4 py-2.5 bg-[#FF4D00]/[0.06] border border-[#FF4D00]/[0.10] rounded-xl text-sm font-bold tracking-widest text-white/60 uppercase hover:bg-[#FF4D00]/[0.12] transition-all flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Atualizar
                </button>
            </div>

            {/* Info de Conexão */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold tracking-widest text-emerald-500 uppercase font-mono">Status</span>
                        <Database className="w-5 h-5 text-emerald-500/40" />
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                        <span className="text-xl font-bold text-emerald-500">Conectado</span>
                    </div>
                    <p className="text-xs font-mono text-white/30 mt-2 uppercase">Supabase PostgreSQL</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">Projeto</span>
                        <HardDrive className="w-5 h-5 text-white/20" />
                    </div>
                    <span className="text-xl font-bold text-white">arqclose</span>
                    <p className="text-xs font-mono text-white/30 mt-2 uppercase">ID: gebzftenhvwzvgizdzde</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Região</span>
                        <Globe className="w-5 h-5 text-white/20" />
                    </div>
                    <span className="text-xl font-bold text-white">sa-east-1</span>
                    <p className="text-xs font-mono text-white/30 mt-2 uppercase">São Paulo, Brasil</p>
                </motion.div>
            </div>

            {/* Tabelas */}
            <AdminContainer title="schema_public.tables">
                <div className="overflow-x-auto -mx-5 -my-5">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#110D09] border-b border-[#FF4D00]/[0.08]">
                            <tr>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Tabela</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Registros</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Tamanho</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">RLS</th>
                                <th className="px-5 py-4 text-xs font-bold tracking-widest text-white/40 uppercase font-mono">Última Atualização</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#FF4D00]/[0.06]">
                            {TABLES.map((table, i) => (
                                <motion.tr
                                    key={table.name}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="hover:bg-[#FF4D00]/[0.04] transition-colors"
                                >
                                    <td className="px-5 py-4">
                                        <span className="text-base font-mono font-bold text-white/80">{table.name}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-base font-bold text-white/60">{table.rows.toLocaleString("pt-BR")}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-mono text-white/50">{table.size}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <StatusBadge status={table.rls ? "active" : "warning"} />
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="text-sm font-mono text-white/40">{table.lastUpdate}</span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </AdminContainer>
        </div>
    )
}
