"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useParams, useRouter } from "next/navigation"
import {
    ChevronLeft,
    MessageCircle,
    FileText,
    Eye,
    Clock,
    Calendar,
    User,
    CheckCircle2,
    ArrowUpRight,
    TrendingUp,
    Download,
    Share2,
    MoreHorizontal,
    ExternalLink,
    Copy,
    Flame,
    Shield,
    Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { FolderContainer } from "@/components/ui/folder-container"
import { supabase } from "@/lib/supabase/client"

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
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function PropostaDetailPage() {
    const params = useParams()
    const router = useRouter()
    const slug = params.slug as string

    const [mounted, setMounted] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [projeto, setProjeto] = useState<any>(null)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        setMounted(true)
        fetchProposal()
    }, [slug])

    async function fetchProposal() {
        try {
            setIsLoading(true)
            // Try fetching by primary key (ID) first, then fallback to Slug
            let query = supabase
                .from('proposals')
                .select(`
                    *,
                    clients ( name, phone )
                `)

            // Check if slug is a valid UUID
            const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(slug);

            const { data, error } = isUuid
                ? await query.eq('id', slug).single()
                : await query.eq('slug', slug).single()

            if (error) {
                // If ID query failed, try Slug query as fallback for mixed states
                const { data: fallbackData, error: fallbackError } = await query.eq('slug', slug).single()
                if (fallbackError) throw fallbackError
                setProjeto(fallbackData)
            } else {
                setProjeto(data)
            }
        } catch (error) {
            console.error('Error fetching proposal details:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const copyLink = () => {
        const link = `${window.location.origin}/p/${projeto?.slug || projeto?.id}`
        navigator.clipboard.writeText(link)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    if (!mounted) return null

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <Loader2 className="w-8 h-8 animate-spin text-black/20 mb-4" />
                <p className="text-xs font-mono text-black/40 uppercase tracking-widest">Carregando detalhes...</p>
            </div>
        )
    }

    if (!projeto) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <FolderContainer title="" containerClassName="w-12 h-12 text-red-500 mb-4">
                    <div className="w-12 h-12" />
                </FolderContainer>
                <h2 className="text-xl font-bold mb-2">Proposta não encontrada</h2>
                <Button onClick={() => router.back()} variant="outline" className="mt-4">Voltar</Button>
            </div>
        )
    }

    const status = statusConfig[projeto.status] || statusConfig.draft
    const clientName = projeto.clients ? (Array.isArray(projeto.clients) ? projeto.clients[0]?.name : projeto.clients.name) : 'Cliente a Definir'

    // Parse content
    const items = projeto.content?.scopeItems || []
    const description = projeto.content?.concept_vision || 'Nenhuma descrição conceitual fornecida.'

    // Formatar datas e valores
    const dateStr = new Date(projeto.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    const valueStr = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(projeto.total_value || projeto.value || 0)
    const publicLink = `${window.location.host}/p/${projeto.slug || projeto.id}`

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-20">
            {/* Navigation breadcrumb */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-black/50 hover:text-black transition-colors w-fit group"
                >
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Voltar
                </button>
            </motion.div>

            {/* === JANELA: HEADER DO PROJETO === */}
            <FolderContainer title={`projeto.${projeto.id.split('-')[0].toLowerCase()}`} path="ARQCLOSE > PROPOSTAS > DETAIL" containerClassName="!mb-0">
                <div className="p-6 md:p-10">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="flex-1">
                            {/* Status badge */}
                            <div className="flex items-center gap-3 mb-4 flex-wrap">
                                <span className="text-sm font-mono text-black/60 tracking-wider uppercase px-3 py-1.5 bg-black/[0.04] rounded-lg border border-black/[0.06]">
                                    {projeto.id.split('-')[0]}
                                </span>
                                <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase ${status.bg} ${status.color}`}>
                                    <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                                    {status.label}
                                </span>
                            </div>
                            {/* Title */}
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-3">
                                {projeto.name}
                            </h1>
                            {/* Meta */}
                            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-black/60 font-medium">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-black/50" />
                                    <span>{clientName}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-black/50" />
                                    <span>Criada em {dateStr}</span>
                                </div>
                            </div>
                        </div>
                        {/* Actions */}
                        <div className="flex items-center gap-3 shrink-0 flex-wrap">
                            <Button
                                onClick={() => window.open(`https://wa.me/`, '_blank')}
                                className="rounded-full bg-emerald-500 text-white px-6 h-11 font-bold text-sm tracking-wide hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/10 flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp
                            </Button>
                            <Button
                                onClick={copyLink}
                                className="rounded-full bg-black text-white px-6 h-11 font-bold text-sm tracking-wide hover:bg-black/80 transition-all shadow-lg shadow-black/10 flex items-center gap-2"
                            >
                                <Share2 className="w-4 h-4" />
                                Compartilhar
                            </Button>
                            <button className="w-11 h-11 rounded-full border border-black/[0.1] flex items-center justify-center hover:bg-black/[0.03] transition-colors">
                                <MoreHorizontal className="w-5 h-5 text-black/60" />
                            </button>
                        </div>
                    </div>
                </div>
            </FolderContainer>

            {/* === GRID PRINCIPAL === */}
            <div className="grid lg:grid-cols-[1fr,380px] gap-6 lg:gap-8">
                {/* Coluna principal */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    className="space-y-8"
                >
                    {/* JANELA: CONCEITO */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="conceito.briefing" path="DESC > OVERVIEW" containerClassName="!mb-0">
                            <div className="p-8">
                                <p className="text-lg text-black/70 leading-relaxed font-medium">
                                    {description}
                                </p>
                            </div>
                        </FolderContainer>
                    </motion.div>

                    {/* JANELA: INVESTIMENTO — estilo tabela/planilha */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="investimento.detalhado" path="FINANCIAL > BREAKDOWN" containerClassName="!mb-0">
                            <div className="divide-y divide-black/[0.06]">
                                {items.length > 0 ? items.map((item: any, i: number) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * i }}
                                        className={`flex items-start justify-between p-6 hover:bg-black/[0.015] transition-colors group ${!item.obrigatorio ? 'opacity-70' : ''}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="mt-1 w-8 h-8 shrink-0 rounded-lg bg-black/[0.04] flex items-center justify-center text-xs font-bold font-mono text-black/40 border border-black/[0.06]">
                                                {String(i + 1).padStart(2, '0')}
                                            </div>
                                            <div>
                                                <span className="text-sm font-bold text-black/80 group-hover:text-black transition-colors flex items-center gap-2">
                                                    {item.nome}
                                                    {!item.obrigatorio && <span className="text-[9px] uppercase tracking-widest bg-black/5 px-2 py-0.5 rounded-sm text-black/50">Opcional</span>}
                                                </span>
                                                <p className="text-xs text-black/50 mt-1 max-w-md">{item.descricao}</p>
                                            </div>
                                        </div>
                                        <span className="text-sm font-mono font-bold text-black border border-black/5 px-2 py-1 rounded-md shrink-0">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(item.preco) || 0)}
                                        </span>
                                    </motion.div>
                                )) : (
                                    <div className="p-8 text-center text-sm text-black/40">Nenhum escopo detalhado salvo.</div>
                                )}

                                {/* Total row */}
                                <div className="p-6 bg-black/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-[#FF4D00]/10 flex items-center justify-center border border-[#FF4D00]/20">
                                            <CheckCircle2 className="w-4 h-4 text-[#FF4D00]" />
                                        </div>
                                        <span className="text-base font-bold text-black">Total do Projeto</span>
                                    </div>
                                    <span className="text-2xl font-bold text-[#FF4D00] font-mono">{valueStr}</span>
                                </div>
                            </div>
                        </FolderContainer>
                    </motion.div>

                    {/* JANELA: LINK DA PROPOSTA — estilo confirmação */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="acesso.link_vivo" path="RUNTIME > SHARE" containerClassName="!mb-0">
                            <div className="p-8">
                                <div className="flex items-center gap-4 p-4 bg-black/[0.02] rounded-2xl border border-black/[0.06]">
                                    <div className="w-10 h-10 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center shrink-0 border border-[#FF4D00]/20">
                                        <ExternalLink className="w-4 h-4 text-[#FF4D00]" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-black/80 truncate">{publicLink}</p>
                                        <p className="text-xs text-black/50 font-mono mt-0.5">Link ativo, protegido via URL invisível.</p>
                                    </div>
                                    <button
                                        onClick={copyLink}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black text-white text-xs font-bold hover:bg-black/80 transition-colors"
                                    >
                                        {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                                        {copied ? 'Copiado!' : 'Copiar'}
                                    </button>
                                </div>
                            </div>
                        </FolderContainer>
                    </motion.div>
                </motion.div>

                {/* Sidebar */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    className="space-y-6"
                >
                    {/* JANELA: TELEMETRIA AO VIVO */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="telemetria.live" path="TRACKING" containerClassName="!mb-0">
                            <div className="p-6">
                                {/* KPI mini cards */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="p-4 bg-black/[0.02] rounded-xl border border-black/[0.06]">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Eye className="w-4 h-4 text-black/50" />
                                            <span className="text-xs font-bold text-black/50 uppercase font-mono tracking-widest">Views</span>
                                        </div>
                                        <div className="text-2xl font-bold tracking-tight">{projeto.views_count || 0}</div>
                                    </div>
                                    <div className="p-4 bg-black/[0.02] rounded-xl border border-black/[0.06]">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Clock className="w-4 h-4 text-black/50" />
                                            <span className="text-xs font-bold text-black/50 uppercase font-mono tracking-widest">Tempo</span>
                                        </div>
                                        <div className="text-2xl font-bold tracking-tight">-</div>
                                    </div>
                                </div>

                                {/* Activity timeline */}
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-black/60 uppercase tracking-widest px-1">Atividade Recente</p>

                                    <div className="flex gap-3 px-1 group">
                                        <div className="flex flex-col items-center">
                                            <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 bg-[#FF4D00]`} />
                                            <div className="w-[1px] flex-1 bg-black/[0.08] mt-1" />
                                        </div>
                                        <div className="pb-4">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <p className="text-sm font-bold text-black/80">
                                                    {status.label === 'Aceita' ? 'Proposta ACEITA' : 'Proposta Criada'}
                                                </p>
                                            </div>
                                            <p className="text-sm text-black/55 italic mt-0.5">
                                                {status.label === 'Aceita' ? 'Pelo cliente na Proposta Viva' : 'Pela sua Assistente de IA'}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </FolderContainer>
                    </motion.div>

                    {/* JANELA: DETALHES DA IA */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="assistente.memoria" path="AI MEMORY" containerClassName="!mb-0">
                            <div className="p-5 space-y-4">
                                <div className="text-xs text-black/60 leading-relaxed bg-black/5 p-4 rounded-xl border border-black/5">
                                    <strong>Tipo de Escopo Extraído:</strong> <br />
                                    {projeto.content?.scope_type || 'Geral/Indefinido'}
                                </div>
                                <div className="text-xs text-black/60 leading-relaxed bg-black/5 p-4 rounded-xl border border-black/5">
                                    <strong>Condições Sugeridas:</strong> <br />
                                    {projeto.content?.payment_conditions || 'A combinar com o cliente.'}
                                </div>
                            </div>
                        </FolderContainer>
                    </motion.div>

                    {/* JANELA: SEGURANÇA — estilo dialog de confirmação */}
                    <motion.div variants={fadeUp}>
                        <FolderContainer title="segurança.verificação" path="COMPLIANCE" containerClassName="!mb-0">
                            <div className="p-5">
                                <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                                        <Shield className="w-4 h-4 text-emerald-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-black/80 mb-1">Proposta Protegida (MVP)</p>
                                        <p className="text-xs text-black/55 leading-relaxed">
                                            Permissões isoladas via RLS no Supabase. O link público é ofuscado via ID criptográfico.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FolderContainer>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}
