"use client"

import { useState } from "react"
import { Sparkles, Mic, Info, Plus, Trash2, Star, Loader2, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAIGeneration } from "@/hooks/use-ai-generation"
import { PropostaData } from "@/store/use-proposal-store"

interface StepTextoProps {
    data: PropostaData
    updateData: (partial: Partial<PropostaData>) => void
}

export default function StepTexto({ data, updateData }: StepTextoProps) {
    const [novoDiferencial, setNovoDiferencial] = useState("")
    const { generate, isLoading, error } = useAIGeneration()
    const [activeTask, setActiveTask] = useState<string | null>(null)
    const [successTask, setSuccessTask] = useState<string | null>(null)

    const textareaClass =
        "w-full bg-white border border-black/[0.08] rounded-xl px-4 py-4 text-sm font-medium text-black placeholder:text-black/25 outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/10 transition-all tracking-tight resize-none leading-relaxed"

    const addDiferencial = () => {
        if (!novoDiferencial.trim()) return
        updateData({ diferenciais: [...data.diferenciais, novoDiferencial.trim()] })
        setNovoDiferencial("")
    }

    const removeDiferencial = (index: number) => {
        updateData({ diferenciais: data.diferenciais.filter((_, i) => i !== index) })
    }

    const buildContext = () => ({
        nome: data.nome,
        tipo: data.tipo,
        metragem: data.metragem,
        localizacao: data.localizacao,
        descricaoBreve: data.descricaoBreve,
        cliente: data.cliente,
        prazo: data.prazo,
        itensEscopo: data.itens?.map((item) => item.nome) || [],
        diferenciais: data.diferenciais,
    })

    const handleGenerate = async (task: "memorial" | "argumento") => {
        setActiveTask(task)
        setSuccessTask(null)
        try {
            const result = await generate(task, buildContext())
            if (task === "memorial") {
                updateData({ memorial: result })
            } else {
                updateData({ argumentoVenda: result })
            }
            setSuccessTask(task)
            setTimeout(() => setSuccessTask(null), 3000)
        } catch {
            // Error is handled by the hook
        } finally {
            setActiveTask(null)
        }
    }

    const isGenerating = (task: string) => isLoading && activeTask === task

    return (
        <div className="space-y-8">
            {/* Error banner */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-medium"
                    >
                        ⚠️ {error}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Memorial */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-bold tracking-[0.15em] text-black/50 uppercase font-mono">
                        Memorial Descritivo
                    </label>
                    <button
                        onClick={() => handleGenerate("memorial")}
                        disabled={isLoading}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${isGenerating("memorial")
                            ? "bg-[#FF4D00]/10 border border-[#FF4D00]/20 text-[#FF4D00] cursor-wait"
                            : successTask === "memorial"
                                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600"
                                : "bg-black text-white hover:bg-black/80 shadow-sm"
                            }`}
                    >
                        {isGenerating("memorial") ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Gerando...
                            </>
                        ) : successTask === "memorial" ? (
                            <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Gerado!
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-3.5 h-3.5" />
                                Gerar com IA
                            </>
                        )}
                    </button>
                </div>
                <div className="relative">
                    <textarea
                        value={data.memorial}
                        onChange={(e) => updateData({ memorial: e.target.value })}
                        placeholder="Descreva o conceito do projeto, inspirações arquitetônicas, soluções espaciais propostas e diferenciais técnicos. Este texto aparecerá na seção principal da sua proposta viva..."
                        rows={6}
                        className={textareaClass}
                    />
                    {/* Shimmer overlay while generating */}
                    <AnimatePresence>
                        {isGenerating("memorial") && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-gradient-to-r from-white/0 via-[#FF4D00]/[0.04] to-white/0 rounded-xl overflow-hidden pointer-events-none"
                            >
                                <motion.div
                                    animate={{ x: ["-100%", "200%"] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF4D00]/[0.08] to-transparent"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <p className="text-xs text-black/40 mt-2">
                    Dica: Preencha o briefing e escopo primeiro para uma geração mais personalizada.
                </p>
            </div>

            {/* Argumento de Venda */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-bold tracking-[0.15em] text-black/50 uppercase font-mono">
                        Argumento de Venda
                    </label>
                    <button
                        onClick={() => handleGenerate("argumento")}
                        disabled={isLoading}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${isGenerating("argumento")
                            ? "bg-[#FF4D00]/10 border border-[#FF4D00]/20 text-[#FF4D00] cursor-wait"
                            : successTask === "argumento"
                                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600"
                                : "bg-black text-white hover:bg-black/80 shadow-sm"
                            }`}
                    >
                        {isGenerating("argumento") ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Gerando...
                            </>
                        ) : successTask === "argumento" ? (
                            <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Gerado!
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-3.5 h-3.5" />
                                Gerar com IA
                            </>
                        )}
                    </button>
                </div>
                <div className="relative">
                    <textarea
                        value={data.argumentoVenda}
                        onChange={(e) => updateData({ argumentoVenda: e.target.value })}
                        placeholder="Por que o cliente deveria aceitar esta proposta? Destaque seu diferencial, experiência relevante e os benefícios exclusivos do seu serviço..."
                        rows={4}
                        className={textareaClass}
                    />
                    <AnimatePresence>
                        {isGenerating("argumento") && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-gradient-to-r from-white/0 via-[#FF4D00]/[0.04] to-white/0 rounded-xl overflow-hidden pointer-events-none"
                            >
                                <motion.div
                                    animate={{ x: ["-100%", "200%"] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF4D00]/[0.08] to-transparent"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Diferenciais */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Star className="w-3.5 h-3.5 text-black/30" />
                    <label className="block text-sm font-bold tracking-[0.15em] text-black/50 uppercase font-mono">
                        Seus Diferenciais
                    </label>
                </div>
                <p className="text-xs text-black/40 mb-3">
                    Liste os diferenciais que serão exibidos na proposta como bullet points.
                </p>
                <div className="space-y-2">
                    {data.diferenciais.map((diff, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/[0.06] group">
                            <div className="w-2 h-2 rounded-full bg-[#FF4D00] shrink-0" />
                            <span className="flex-1 text-sm text-black/70">{diff}</span>
                            <button
                                onClick={() => removeDiferencial(i)}
                                className="w-6 h-6 rounded flex items-center justify-center text-black/15 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={novoDiferencial}
                            onChange={(e) => setNovoDiferencial(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addDiferencial()}
                            placeholder="Adicionar diferencial..."
                            className="flex-1 bg-white border border-black/[0.08] rounded-xl px-4 py-2.5 text-sm font-medium text-black placeholder:text-black/25 outline-none focus:border-[#FF4D00] transition-all tracking-tight"
                        />
                        <button
                            onClick={addDiferencial}
                            className="px-3 py-2.5 rounded-xl bg-black text-white text-sm font-bold hover:bg-black/90 transition-all"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Audio */}
            <div className="p-5 rounded-2xl border border-dashed border-black/[0.08] bg-black/[0.01]">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.03] flex items-center justify-center shrink-0">
                        <Mic className="w-5 h-5 text-black/20" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold tracking-tight text-black/50">
                                Transcrição de Áudio do Cliente
                            </h3>
                            <span className="px-2 py-0.5 rounded-full bg-[#FF4D00]/10 text-[#FF4D00] text-[9px] font-bold tracking-wider uppercase">
                                Em breve
                            </span>
                        </div>
                        <p className="text-xs text-black/40 mt-1 leading-relaxed">
                            Em breve, envie áudios de conversas com seu cliente. Nossa IA transcreve, extrai informações-chave e preenche automaticamente.
                        </p>
                    </div>
                </div>
            </div>

            {/* Tips */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FF4D00]/[0.03] border border-[#FF4D00]/10">
                <Info className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5" />
                <div>
                    <p className="text-xs font-bold text-[#FF4D00] tracking-tight">Dica profissional</p>
                    <p className="text-xs text-black/50 mt-0.5 leading-relaxed">
                        Propostas com memorial descritivo personalizado têm 34% mais taxa de aceite.
                        Adicione pelo menos 3 diferenciais para reforçar sua autoridade técnica.
                    </p>
                </div>
            </div>
        </div>
    )
}
