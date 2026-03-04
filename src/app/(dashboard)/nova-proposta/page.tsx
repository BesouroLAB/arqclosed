"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Sparkles, Save, Loader2, Copy, CheckCircle2, ExternalLink, MessageCircle, X, Share2 } from "lucide-react"
import { MainEditor } from "@/components/builder/MainEditor"
import { useProposalStore } from "@/store/use-proposal-store"
import AIWizard from "./wizard-steps/ai-wizard"
import { supabase } from "@/lib/supabase/client"

import { useRouter } from "next/navigation"

export default function NovaPropostaPage() {
    const router = useRouter()
    const [flowType, setFlowType] = useState<"select" | "manual" | "ai">("select")
    const [isSaving, setIsSaving] = useState(false)
    const [proposalId, setProposalId] = useState<string | null>(null)
    const [proposalSlug, setProposalSlug] = useState<string | null>(null)
    const [showLinkModal, setShowLinkModal] = useState(false)
    const [copied, setCopied] = useState(false)

    const { data, updateData } = useProposalStore();

    const generateSlug = (name: string) => {
        const base = name.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, "");
        const shortHash = Math.random().toString(36).substring(2, 6);
        return `${base}-${shortHash}`;
    }

    const proposalLink = proposalSlug
        ? `${typeof window !== "undefined" ? window.location.origin : ""}/p/${proposalSlug}`
        : (proposalId ? `${typeof window !== "undefined" ? window.location.origin : ""}/p/${proposalId}` : "")

    const handleCopyLink = () => {
        navigator.clipboard.writeText(proposalLink)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleSaveEditor = async (json: string) => {
        setIsSaving(true)
        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()

            if (authError || !user) {
                alert("Sessão expirada ou usuário não logado.")
                return
            }

            const slug = proposalSlug || generateSlug(data.cliente || "proposta");

            const payload = {
                user_id: user.id,
                client_name: data.cliente || "Novo Cliente",
                project_type: data.tipo || "não definido",
                status: "draft" as const,
                total_value: data.itens?.reduce((sum: number, item: any) => sum + (item.preco || 0), 0) || 0,
                slug: slug,
                content: {
                    ...data,
                    builderState: json
                }
            }

            let response;
            if (proposalId) {
                response = await supabase
                    .from('proposals')
                    .update(payload)
                    .eq('id', proposalId)
                    .select()
                    .single()
            } else {
                response = await supabase
                    .from('proposals')
                    .insert(payload)
                    .select()
                    .single()
            }

            if (response.error) throw response.error

            setProposalId(response.data.id)
            setProposalSlug(response.data.slug)
            setShowLinkModal(true)
        } catch (error: any) {
            console.error("Erro ao salvar:", error)
            alert(`Erro ao salvar: ${error.message}`)
        } finally {
            setIsSaving(false)
        }
    }

    // --- RENDER FLOW SELECTOR ---
    if (flowType === "select") {
        return (
            <div className="max-w-5xl mx-auto py-12">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-8 h-[1px] bg-black/10" />
                        <span className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-[0.3em]">arqclose.engine</span>
                        <div className="w-8 h-[1px] bg-black/10" />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter mb-4 text-black">
                        Criar Nova Proposta
                    </h1>
                    <p className="text-black/50 text-lg max-w-xl mx-auto">
                        Escolha o ponto de partida para a sua proposta de alto valor. Use a inteligência artificial para agilizar ou o editor visual para total controle.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* Manual/Visual Editor Option */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        onClick={() => setFlowType("manual")}
                        className="bg-white p-10 rounded-3xl border border-black/5 shadow-[0_20px_40px_rgba(0,0,0,0.03)] cursor-pointer hover:border-black/20 transition-all group relative overflow-hidden"
                    >
                        <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                            <Save className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight mb-3">Editor Visual</h3>
                        <p className="text-black/50 leading-relaxed mb-8">
                            Arraste blocos de funil psicológico e monte sua proposta visualmente com templates prontos.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm font-medium text-black/70">
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-black/20" /> Templates Estruturados</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-black/20" /> Funil de Conversão</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-black/20" /> Edição Visual Craft.js</li>
                        </ul>
                        <div className="font-bold text-sm tracking-tight flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                            Abrir Editor <ArrowRight className="w-4 h-4" />
                        </div>
                    </motion.div>

                    {/* AI Option */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        onClick={() => setFlowType("ai")}
                        className="bg-white p-10 rounded-3xl border border-[#FF4D00]/20 shadow-[0_20px_40px_rgba(255,77,0,0.1)] cursor-pointer hover:border-[#FF4D00]/50 transition-all group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF4D00]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <div className="w-16 h-16 bg-[#FF4D00] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#FF4D00]/30">
                                    <Sparkles className="w-8 h-8" />
                                </div>
                                <span className="bg-[#FF4D00]/10 text-[#FF4D00] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#FF4D00]/20">
                                    BETA
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold tracking-tight mb-3">Assistente IA</h3>
                            <p className="text-black/50 leading-relaxed mb-8">
                                Gravação de áudio ou escopo falado. Nossa IA monta a estrutura do funil para você em segundos.
                            </p>
                            <ul className="space-y-3 mb-8 text-sm font-medium text-black/70">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" /> Transcrição Inteligente</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" /> Preenchimento Automático</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" /> Economia de 80% do tempo</li>
                            </ul>
                            <div className="font-bold text-sm tracking-tight flex items-center gap-2 text-[#FF4D00]">
                                Iniciar com IA <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <button
                    onClick={() => setFlowType("manual")}
                    className="mx-auto block text-black/20 hover:text-black/40 transition-colors text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                    Pular para o Editor →
                </button>
            </div>
        )
    }

    if (flowType === "ai") {
        return (
            <div className="py-12">
                <AIWizard
                    onCancel={() => setFlowType("select")}
                    onSuccess={() => {
                        setFlowType("manual");
                    }}
                />
            </div>
        )
    }

    // --- RENDER VISUAL EDITOR ---
    return (
        <div className="fixed inset-0 z-[100] bg-white">
            <MainEditor
                initialData={data.builderState}
                onSave={handleSaveEditor}
                onBack={() => setFlowType("select")}
            />

            {/* Save Success Modal with Trackable Link */}
            <AnimatePresence>
                {showLinkModal && proposalLink && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"
                        >
                            <div className="h-2 bg-emerald-500 w-full" />
                            <div className="p-8 text-center">
                                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                                </div>
                                <h2 className="text-xl font-black tracking-tight mb-2">Proposta Salva!</h2>
                                <p className="text-sm text-black/50 mb-6">
                                    Envie o link abaixo para seu cliente visualizar a proposta.
                                </p>

                                {/* Link Box */}
                                <div className="flex items-center gap-2 bg-black/[0.03] border border-black/[0.08] rounded-xl p-3 mb-6">
                                    <ExternalLink className="w-4 h-4 text-[#FF4D00] shrink-0" />
                                    <span className="text-sm font-mono text-black/70 truncate flex-1 text-left">
                                        {proposalLink.replace(window.location.origin, "")}
                                    </span>
                                    <button
                                        onClick={handleCopyLink}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-black text-white rounded-lg text-xs font-bold hover:bg-black/80 transition-colors shrink-0"
                                    >
                                        {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                        {copied ? "Copiado!" : "Copiar"}
                                    </button>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            const text = `Olá! Segue a proposta do seu projeto: ${proposalLink}`
                                            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank")
                                        }}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={() => window.open(proposalLink, "_blank")}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-black/[0.05] text-black rounded-xl text-sm font-bold hover:bg-black/[0.1] transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Visualizar
                                    </button>
                                </div>

                                <button
                                    onClick={() => router.push("/propostas")}
                                    className="mt-4 text-xs text-black/30 hover:text-black/60 font-bold uppercase tracking-widest transition-colors"
                                >
                                    Ir para minhas propostas
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}
