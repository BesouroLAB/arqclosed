"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AdminContainer, AdminHeader, StatusBadge } from "@/components/admin/shared"
import { Search, UserPlus, Mail, Crown } from "lucide-react"

const USERS = [
    { name: "Tiago Fernandes", email: "tiago@arqclose.com", role: "admin", plan: "Elite", status: "active" as const, credits: 2000, proposals: 12, joined: "01/01/2026" },
    { name: "Ana Mendes", email: "ana.mendes@gmail.com", role: "architect", plan: "Studio", status: "active" as const, credits: 380, proposals: 8, joined: "15/01/2026" },
    { name: "Carlos Lima", email: "carlos.arq@outlook.com", role: "architect", plan: "Solo", status: "active" as const, credits: 42, proposals: 5, joined: "03/02/2026" },
    { name: "Beatriz Souza", email: "bia.arq@email.com", role: "architect", plan: "Solo", status: "active" as const, credits: 50, proposals: 2, joined: "20/02/2026" },
    { name: "Roberto Alves", email: "roberto@arqstudio.com.br", role: "architect", plan: "Solo", status: "inactive" as const, credits: 15, proposals: 1, joined: "10/02/2026" },
]

const planColors: Record<string, string> = {
    "Solo": "text-white/60 bg-white/[0.04]",
    "Studio": "text-blue-400 bg-blue-500/10",
    "Elite": "text-[#FF4D00] bg-[#FF4D00]/10",
}

export default function UsersPage() {
    const [search, setSearch] = useState("")

    const filtered = USERS.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    )

    const totalUsers = USERS.length
    const activeUsers = USERS.filter(u => u.status === "active").length
    const newThisWeek = 1
    const churnRate = ((totalUsers - activeUsers) / totalUsers * 100)

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <AdminHeader system="sistema / user_management.v1" title="Usuários" />
                <button className="px-5 py-2.5 bg-[#FF4D00] text-white rounded-xl text-sm font-bold tracking-widest uppercase hover:bg-[#E64400] transition-all flex items-center gap-2 shadow-lg shadow-[#FF4D00]/20">
                    <UserPlus className="w-4 h-4" />
                    Convidar
                </button>
            </div>

            {/* Métricas */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total", value: totalUsers, sub: "usuários cadastrados" },
                    { label: "Ativos", value: activeUsers, sub: "usando a plataforma" },
                    { label: "Novos (7d)", value: newThisWeek, sub: "última semana" },
                    { label: "Churn", value: `${churnRate.toFixed(1)}%`, sub: "taxa de cancelamento" },
                ].map((m, i) => (
                    <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                        <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">{m.label}</span>
                        <p className="text-3xl font-bold text-white mt-2">{m.value}</p>
                        <p className="text-xs font-mono text-white/30 mt-1 uppercase tracking-wider">{m.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Busca */}
            <div className="flex items-center gap-2 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-xl px-4 py-3 max-w-md">
                <Search className="w-5 h-5 text-white/30" />
                <input
                    type="text"
                    placeholder="Buscar por nome ou email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent text-sm font-bold text-white placeholder:text-white/30 outline-none w-full tracking-tight"
                />
            </div>

            {/* Lista de Usuários */}
            <AdminContainer title="usuarios_registrados.list">
                <div className="space-y-1 -mx-5 -my-5">
                    {filtered.map((user, i) => (
                        <motion.div key={user.email} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                            className="flex items-center justify-between px-5 py-5 hover:bg-[#FF4D00]/[0.04] transition-colors border-b border-[#FF4D00]/[0.06] last:border-0">
                            <div className="flex items-center gap-4">
                                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${user.role === "admin" ? "bg-[#FF4D00] text-white shadow-lg shadow-[#FF4D00]/20" : "bg-white/10 text-white/70"}`}>
                                    {user.name.split(" ").map(n => n[0]).join("")}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-base font-bold text-white">{user.name}</span>
                                        {user.role === "admin" && <Crown className="w-4 h-4 text-[#FF4D00]" />}
                                    </div>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <Mail className="w-3.5 h-3.5 text-white/20" />
                                        <span className="text-sm font-mono text-white/40">{user.email}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${planColors[user.plan]}`}>
                                    {user.plan}
                                </span>
                                <div className="text-right">
                                    <p className="text-sm font-mono text-white/50">{user.credits} créditos</p>
                                    <p className="text-xs text-white/30 font-mono">{user.proposals} propostas</p>
                                </div>
                                <StatusBadge status={user.status} />
                                <span className="text-sm font-mono text-white/30">{user.joined}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </AdminContainer>
        </div>
    )
}
