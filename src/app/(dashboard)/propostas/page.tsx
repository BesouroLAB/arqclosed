"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FolderContainer } from "@/components/ui/folder-container"
import {
    Search,
    Plus,
    Eye,
    Clock,
    ArrowUpRight,
    Calendar,
    User,
    Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { supabase } from "@/lib/supabase/client"

// Definindo o tipo para bater com o Schema do MVP
type Proposal = {
    id: string
    name: string
    status: "draft" | "active" | "viewed" | "sent" | "accepted" | "rejected" | "expired"
    value: number
    cover_image: string | null
    created_at: string
    views_count: number
    clients: { name: string } | null
    slug: string | null
}

const tabs = [
    { key: "all", label: "Todas" },
    { key: "active", label: "Ativas" },
    { key: "viewed", label: "Visualizadas" },
    { key: "sent", label: "Enviadas" },
    { key: "accepted", label: "Aceitas" },
    { key: "rejected", label: "Rejeitadas" },
]

const statusConfig: Record<string, { label: string; color: string; bg: string; dot: string }> = {
    draft: { label: "Rascunho", color: "text-black/50", bg: "bg-black/[0.05]", dot: "bg-black/40" },
    active: { label: "Ativa", color: "text-blue-700", bg: "bg-blue-500/10", dot: "bg-blue-500" },
    viewed: { label: "Visualizada", color: "text-amber-700", bg: "bg-amber-500/10", dot: "bg-amber-500" },
    sent: { label: "Enviada", color: "text-blue-700", bg: "bg-blue-500/10", dot: "bg-blue-500" },
    accepted: { label: "Aceita", color: "text-emerald-700", bg: "bg-emerald-500/10", dot: "bg-emerald-500" },
    rejected: { label: "Rejeitada", color: "text-red-600", bg: "bg-red-500/8", dot: "bg-red-500" },
    expired: { label: "Expirada", color: "text-black/40", bg: "bg-black/5", dot: "bg-black/30" },
}

const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function PropostasPage() {
    const [mounted, setMounted] = useState(false)
    const [activeTab, setActiveTab] = useState("all")
    const [search, setSearch] = useState("")
    const [proposals, setProposals] = useState<Proposal[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setMounted(true)
        fetchProposals()
    }, [])

    async function fetchProposals() {
        try {
            setIsLoading(true)
            const { data, error } = await supabase
                .from('proposals')
                .select(`
                    id, 
                    client_name, 
                    project_type,
                    status, 
                    total_value, 
                    cover_image, 
                    created_at, 
                    view_count,
                    slug,
                    content
                `)
                .order('created_at', { ascending: false })

            if (error) throw error
            setProposals((data || []).map((p: any) => ({
                id: p.id,
                name: p.content?.nome || p.content?.builderState ? (p.content?.nome || `Proposta - ${p.client_name}`) : `Proposta - ${p.client_name}`,
                status: p.status,
                value: p.total_value || 0,
                cover_image: p.cover_image,
                created_at: p.created_at,
                views_count: p.view_count || 0,
                clients: { name: p.client_name },
                slug: p.slug
            })))
        } catch (error) {
            console.error('Error fetching proposals:', error)
        } finally {
            setIsLoading(false)
        }
    }

    if (!mounted) return null

    const filtered = proposals.filter((prop) => {
        const matchTab = activeTab === "all" || prop.status === activeTab
        const clientName = prop.clients?.name || 'Cliente sem nome'
        const matchSearch = prop.name.toLowerCase().includes(search.toLowerCase()) ||
            clientName.toLowerCase().includes(search.toLowerCase())
        return matchTab && matchSearch
    })

    // Contadores dinâmicos
    const counts = tabs.reduce((acc, tab) => {
        if (tab.key === "all") {
            acc[tab.key] = proposals.length
        } else {
            acc[tab.key] = proposals.filter(p => p.status === tab.key).length
        }
        return acc
    }, {} as Record<string, number>)

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs tracking-widest text-black/50 uppercase">
                        pipeline / propostas.manager
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-black">
                        Propostas
                    </h1>
                    <Link href="/nova-proposta">
                        <Button className="rounded-full bg-black text-white px-6 h-11 font-bold text-xs tracking-wide hover:opacity-80 transition-opacity shadow-lg shadow-black/10 flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Nova Proposta
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Filters bar */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Tabs */}
                <div className="flex items-center gap-1 bg-black/[0.03] border border-black/[0.06] rounded-xl p-1 overflow-x-auto w-full sm:w-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${activeTab === tab.key
                                ? "bg-black text-white shadow-sm"
                                : "text-black/50 hover:text-black hover:bg-black/[0.05]"
                                }`}
                        >
                            {tab.label}
                            {counts[tab.key] > 0 && (
                                <span className={`ml-1.5 text-[11px] ${activeTab === tab.key ? "text-white/50" : "text-black/30"}`}>
                                    {counts[tab.key]}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="flex items-center gap-2 bg-black/[0.03] border border-black/[0.06] rounded-xl px-4 py-2.5 w-full sm:w-64">
                    <Search className="w-4 h-4 text-black/40" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar proposta..."
                        className="bg-transparent text-sm font-medium text-black placeholder:text-black/40 outline-none w-full tracking-tight"
                    />
                </div>
            </motion.div>

            {/* Loading State */}
            {isLoading && (
                <div className="flex flex-col items-center justify-center py-20 mt-10">
                    <Loader2 className="w-8 h-8 animate-spin text-black/20 mb-4" />
                    <p className="text-xs font-mono text-black/40 uppercase tracking-widest">Sincronizando propostas...</p>
                </div>
            )}

            {/* Proposals grid */}
            {!isLoading && (
                <motion.div variants={stagger} initial="hidden" animate="show" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((prop) => {
                            const status = statusConfig[prop.status] || statusConfig.draft

                            // Define cover - usa imagem do banco ou um placeholder abstrato bacana 
                            const coverImg = prop.cover_image || "/patterns/arch-placeholder.jpg"

                            // Formata data e moeda
                            const dateStr = new Date(prop.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
                            const valueStr = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(prop.value)

                            return (
                                <Link key={prop.id} href={`/propostas/${prop.slug || prop.id}`} className="block h-full">
                                    <motion.div
                                        variants={fadeUp}
                                        layout
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                        className="group bg-white border border-black/[0.08] rounded-[1.5rem] overflow-hidden hover:shadow-xl hover:shadow-black/[0.06] hover:border-black/15 transition-all duration-500 cursor-pointer h-full flex flex-col"
                                    >
                                        <div className="h-36 relative overflow-hidden bg-black/5">
                                            {/* Placeholder div fallback e Image components the proper Next way */}
                                            {prop.cover_image ? (
                                                <Image
                                                    src={coverImg}
                                                    alt={prop.name}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D00]/10 to-transparent group-hover:scale-105 transition-transform duration-700" />
                                            )}

                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                                            <div className="absolute top-3 left-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-white/90 backdrop-blur-md ${status.color}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                                                    {status.label}
                                                </span>
                                            </div>
                                            <div className="absolute top-3 right-4">
                                                <span className="text-[11px] font-mono text-white/80 tracking-widest uppercase bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full">
                                                    {prop.id.split('-')[0]}...
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5 pt-3 flex flex-col flex-1 pb-4">
                                            <h3 className="font-bold text-sm tracking-tight mb-2 group-hover:text-[#FF4D00] transition-colors line-clamp-2 leading-snug">
                                                {prop.name}
                                            </h3>
                                            <div className="flex items-center gap-2 mb-auto">
                                                <User className="w-3.5 h-3.5 text-black/35 shrink-0" />
                                                <span className="text-xs text-black/55 font-medium truncate">
                                                    {prop.clients ? (Array.isArray(prop.clients) ? prop.clients[0]?.name : prop.clients.name) : 'Cliente a Definir'}
                                                </span>
                                            </div>

                                            <div className="mt-4 flex flex-col gap-3">
                                                {/* Metrics row */}
                                                <div className="flex items-center justify-between pt-3 border-t border-black/[0.06]">
                                                    <div className="flex items-center gap-1.5">
                                                        <Eye className="w-3.5 h-3.5 text-black/30 shrink-0" />
                                                        <span className="text-xs font-mono text-black/50">{prop.views_count || 0}</span>
                                                    </div>
                                                    <span className="text-sm font-bold text-black/70 bg-black/5 px-2 py-0.5 rounded-md">{valueStr}</span>
                                                </div>

                                                {/* Date + action */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5 text-black/25 shrink-0" />
                                                        <span className="text-[10px] font-mono text-black/40 tracking-wider capitalize">{dateStr}</span>
                                                    </div>
                                                    <ArrowUpRight className="w-4 h-4 text-black/20 group-hover:text-[#FF4D00] transition-colors" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            )
                        })}
                    </AnimatePresence>
                </motion.div>
            )}

            {!isLoading && filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-black/10 rounded-3xl bg-black/[0.02]">
                    <div className="w-12 h-12 bg-[#FF4D00]/10 rounded-full flex items-center justify-center mb-4">
                        <FolderContainer title="" containerClassName="w-5 h-5 text-[#FF4D00]">
                            <div className="w-5 h-5" />
                        </FolderContainer>
                    </div>
                    <p className="text-sm font-bold tracking-tight text-black/60 mb-1">Nenhuma proposta encontrada</p>
                    <p className="text-xs text-black/40 mb-6 max-w-sm">
                        As propostas criadas aparecerão aqui. Clique em "Nova Proposta" para gerar uma proposta com Inteligência Artificial.
                    </p>
                    <Link href="/nova-proposta">
                        <Button className="rounded-full bg-black text-white px-6 font-bold text-xs">
                            Criar Mágica
                        </Button>
                    </Link>
                </div>
            )}

            <div className="h-10" />
        </div>
    )
}
