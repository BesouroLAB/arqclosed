"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowRight, X, Loader2, MessageSquare } from "lucide-react"
import { useProposalStore } from "@/store/use-proposal-store"

export default function AIWizard({ onCancel, onSuccess }: { onCancel: () => void; onSuccess: () => void }) {
    const [step, setStep] = useState<"input" | "processing">("input")
    const [textInput, setTextInput] = useState("")
    const updateData = useProposalStore((state) => state.updateData)

    const handleProcess = async () => {
        if (textInput.trim() === "") return

        setStep("processing")

        try {
            const formData = new FormData()
            formData.append("text", textInput)

            const response = await fetch('/api/proposals/generate', {
                method: 'POST',
                body: formData
            })

            const json = await response.json()

            if (json.success && json.proposalData) {
                const pd = json.proposalData;

                // Mapeia os dados gerados pela IA para a store global
                updateData({
                    nome: pd.nome || "Nova Proposta",
                    cliente: pd.cliente || "",
                    tipo: ["residencial", "comercial", "reforma", "consultoria", "interiores", "urbanismo"].includes(pd.tipo) ? pd.tipo : "residencial",
                    localizacao: pd.localizacao || "",
                    metragem: pd.metragem?.toString() || "",
                    estiloArquitetonico: pd.estiloArquitetonico || "",
                    argumentoVenda: pd.argumentoVenda || "",
                    memorial: pd.memorial || "",
                    prazo: pd.prazo || "",
                    itens: Array.isArray(pd.itens) ? pd.itens.map((item: any) => ({
                        id: crypto.randomUUID(),
                        nome: item.nome || "",
                        descricao: item.descricao || "",
                        preco: Number(item.preco) || 0,
                        obrigatorio: Boolean(item.obrigatorio),
                        selecionado: true
                    })) : [],
                    cronograma: Array.isArray(pd.cronograma) ? pd.cronograma.map((c: any) => ({
                        id: crypto.randomUUID(),
                        etapa: c.etapa || "",
                        prazo: c.prazo || "",
                        descricao: c.descricao || ""
                    })) : [],
                    condicoesPagamento: pd.condicoesPagamento || "",
                    garantias: pd.garantias || "",
                    status: "rascunho"
                })

                onSuccess()
            } else {
                console.error("AI Wizard Error:", json.error)
                alert("Erro ao gerar proposta inteligente: " + json.error)
                setStep("input")
            }
        } catch (error) {
            console.error("Fetch Error:", error)
            alert("Erro de conexão com a IA.")
            setStep("input")
        }
    }

    return (
        <div className="max-w-4xl mx-auto w-full">
            <AnimatePresence mode="wait">

                {/* STEP 1: INPUT */}
                {step === "input" && (
                    <motion.div
                        key="input"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-black flex items-center gap-3">
                                    <Sparkles className="w-6 h-6 text-[#FF4D00]" />
                                    Mente ArqClose
                                </h2>
                                <p className="text-black/50 mt-2">Cole as anotações da reunião ou digite o briefing livremente. A IA fará o resto.</p>
                            </div>
                            <button onClick={onCancel} className="p-3 bg-black/[0.03] hover:bg-black/10 rounded-full transition-colors">
                                <X className="w-5 h-5 text-black/60" />
                            </button>
                        </div>

                        <div className="bg-white p-8 rounded-3xl border border-black/5 shadow-[0_20px_40px_rgba(0,0,0,0.03)] flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center">
                                    <MessageSquare className="w-5 h-5 text-black/60" />
                                </div>
                                <h3 className="font-bold text-lg">Briefing de Texto</h3>
                            </div>
                            <textarea
                                value={textInput}
                                onChange={(e) => setTextInput(e.target.value)}
                                placeholder="Ex: O cliente João pediu um projeto de interiores completo para seu apartamento de 90m2 no Morumbi. Ele gosta de estilo minimalista com toques industriais. O prazo é apertado, uns 30 dias..."
                                className="w-full flex-1 min-h-[250px] p-4 bg-black/[0.02] border border-black/5 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/50 placeholder:text-black/30 text-sm"
                            />
                        </div>

                        <div className="flex justify-end pt-6 border-t border-black/5">
                            <button
                                onClick={handleProcess}
                                disabled={textInput.trim() === ""}
                                className="px-8 py-4 bg-black text-white font-bold tracking-tight rounded-2xl flex items-center gap-3 hover:bg-black/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_10px_30px_rgba(0,0,0,0.15)] group"
                            >
                                Processar Magia <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* STEP 2: PROCESSING (Loading) */}
                {step === "processing" && (
                    <motion.div
                        key="processing"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center min-h-[400px]"
                    >
                        <div className="relative">
                            <div className="w-32 h-32 border-4 border-[#FF4D00]/20 border-t-[#FF4D00] rounded-full animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles className="w-8 h-8 text-[#FF4D00] animate-pulse" />
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight mt-12 mb-2">Decodificando Briefing</h2>
                        <p className="text-black/40 font-mono text-sm uppercase tracking-[0.2em] animate-pulse">
                            Conectando com Llama 3.1 70B...
                        </p>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    )
}
