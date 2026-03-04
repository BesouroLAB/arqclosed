"use client"

import React, { useState, useCallback, useRef } from "react"
import { useEditor } from "@craftjs/core"
import { Upload, FileText, Loader2, CheckCircle2, AlertCircle, Sparkles, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
type ImportStatus = "idle" | "uploading" | "processing" | "success" | "error"

interface PdfImportFlowProps {
    onSuccess: () => void
    onCancel: () => void
}

const STATUS_CONFIG = {
    uploading: {
        icon: Upload,
        title: "Enviando PDF...",
        description: "Preparando o documento para análise.",
        color: "#FF4D00"
    },
    processing: {
        icon: Sparkles,
        title: "A IA está lendo sua proposta...",
        description: "Extraindo todos os dados e montando os blocos. Isso leva de 20 a 40 segundos.",
        color: "#FF4D00"
    },
    success: {
        icon: CheckCircle2,
        title: "Proposta importada!",
        description: "Todos os dados foram extraídos e montados nos blocos. Agora é só ajustar.",
        color: "#22c55e"
    },
    error: {
        icon: AlertCircle,
        title: "Não conseguimos ler o PDF",
        description: "",
        color: "#ef4444"
    }
}

export const PdfImportFlow = ({ onSuccess, onCancel }: PdfImportFlowProps) => {
    const { actions } = useEditor()
    const [status, setStatus] = useState<ImportStatus>("idle")
    const [errorMessage, setErrorMessage] = useState("")
    const [fileName, setFileName] = useState("")
    const [stylePrompt, setStylePrompt] = useState("")
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        if (file.type !== "application/pdf") {
            setStatus("error")
            setErrorMessage("Apenas arquivos PDF são aceitos.")
            return
        }

        if (file.size > 20 * 1024 * 1024) {
            setStatus("error")
            setErrorMessage("O arquivo é muito grande. Máximo de 20MB.")
            return
        }

        setFileName(file.name)
        setStatus("uploading")

        try {
            const formData = new FormData()
            formData.append("pdf", file)
            if (stylePrompt.trim()) {
                formData.append("stylePrompt", stylePrompt.trim())
            }

            setStatus("processing")

            const response = await fetch("/api/proposals/import-pdf", {
                method: "POST",
                body: formData
            })

            const data = await response.json()

            if (!response.ok || !data.success) {
                setStatus("error")
                setErrorMessage(data.error || "Erro desconhecido ao processar o PDF.")
                return
            }

            // Move straight to success and load the state
            actions.deserialize(data.craftjsState)
            setStatus("success")
            setTimeout(() => onSuccess(), 1500)

        } catch (err: any) {
            setStatus("error")
            setErrorMessage(err.message || "Falha de conexão. Verifique sua internet.")
        }
    }, [actions, onSuccess, stylePrompt])

    const handleRetry = () => {
        setStatus("idle")
        setErrorMessage("")
        setFileName("")
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }



    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-0">
                    <div>
                        <div className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-1 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Etapa 1 de 3
                        </div>
                        <h2 className="text-lg font-bold tracking-tight">Importar Proposta (PDF)</h2>
                    </div>
                    {status !== "processing" && status !== "uploading" && (
                        <button
                            onClick={onCancel}
                            className="p-2 text-black/30 hover:text-black/60 transition-colors rounded-lg hover:bg-black/5"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        {status === "idle" && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <p className="text-sm text-black/50 mb-6 leading-relaxed">
                                    Suba o PDF da proposta que você já usa. Em seguida defina o tom e a identidade visual que nossa IA usará para remodelar sua proposta.
                                </p>

                                {/* NotebookLM Style Prompt Area */}
                                <div className="mb-6 relative">
                                    <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-2 block">
                                        Style Prompt (Opcional)
                                    </label>
                                    <div className="relative">
                                        <textarea
                                            value={stylePrompt}
                                            onChange={(e) => setStylePrompt(e.target.value)}
                                            placeholder="Ex: Quero uma copy agressiva focada em ROI, e design escuro com vidro fosco (glassmorphism)..."
                                            className="w-full h-24 bg-black/[0.02] border border-black/10 rounded-xl p-4 text-sm font-medium text-black focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/50 transition-all resize-none"
                                        />
                                        <div className="absolute right-3 bottom-3 text-black/20">
                                            <Sparkles className="w-4 h-4" />
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-black/30 mt-1.5 ml-1">
                                        Deixe em branco para usarmos a formatação padrão baseada no seu PDF.
                                    </p>
                                </div>

                                <label className="group cursor-pointer block">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".pdf,application/pdf"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />
                                    <div className="border-2 border-dashed border-black/10 group-hover:border-[#FF4D00]/40 rounded-2xl p-12 text-center transition-all group-hover:bg-[#FF4D00]/[0.02]">
                                        <div className="w-16 h-16 mx-auto mb-4 bg-[#FF4D00]/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Upload className="w-7 h-7 text-[#FF4D00]" />
                                        </div>
                                        <p className="text-sm font-bold text-black/70 mb-1">
                                            Clique para selecionar o PDF
                                        </p>
                                        <p className="text-xs text-black/30">
                                            ou arraste e solte aqui · máx. 20MB
                                        </p>
                                    </div>
                                </label>

                                <div className="mt-4 flex items-center gap-2 text-[10px] text-black/30">
                                    <FileText className="w-3 h-3" />
                                    <span>Funciona melhor com propostas que tenham texto selecionável (não escaneadas)</span>
                                </div>
                            </motion.div>
                        )}

                        {(status === "uploading" || status === "processing" || status === "success") && (
                            <motion.div
                                key={status}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="text-center py-8"
                            >
                                {(() => {
                                    const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]
                                    const Icon = config.icon
                                    return (
                                        <>
                                            <div
                                                className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
                                                style={{ backgroundColor: `${config.color}15` }}
                                            >
                                                {status === "processing" ? (
                                                    <Loader2
                                                        className="w-7 h-7 animate-spin"
                                                        style={{ color: config.color }}
                                                    />
                                                ) : (
                                                    <Icon
                                                        className="w-7 h-7"
                                                        style={{ color: config.color }}
                                                    />
                                                )}
                                            </div>
                                            <h3 className="text-lg font-bold tracking-tight mb-2">{config.title}</h3>
                                            <p className="text-sm text-black/40 max-w-sm mx-auto">{config.description}</p>

                                            {fileName && status !== "success" && (
                                                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-black/5 rounded-lg text-xs text-black/40">
                                                    <FileText className="w-3 h-3" />
                                                    {fileName}
                                                </div>
                                            )}

                                            {status === "processing" && (
                                                <div className="mt-6 max-w-xs mx-auto">
                                                    <div className="flex items-center gap-2 text-[10px] text-black/25 mb-1.5 justify-between">
                                                        <span>Extrator de Dados</span>
                                                        <span className="text-[#FF4D00]/50">Copywriter Neural</span>
                                                        <span>Diretor de Arte</span>
                                                    </div>
                                                    <div className="h-1 bg-black/5 rounded-full overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-[#FF4D00] rounded-full"
                                                            initial={{ width: "5%" }}
                                                            animate={{ width: "85%" }}
                                                            transition={{ duration: 30, ease: "linear" }}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )
                                })()}
                            </motion.div>
                        )}

                        {status === "error" && (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="text-center py-8"
                            >
                                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center bg-red-50">
                                    <AlertCircle className="w-7 h-7 text-red-500" />
                                </div>
                                <h3 className="text-lg font-bold tracking-tight mb-2">Não conseguimos ler o PDF</h3>
                                <p className="text-sm text-red-500/70 max-w-sm mx-auto mb-6">{errorMessage}</p>

                                <div className="flex items-center gap-3 justify-center">
                                    <button
                                        onClick={handleRetry}
                                        className="px-6 py-2.5 bg-black text-white rounded-xl font-bold text-sm hover:bg-black/80 transition-colors"
                                    >
                                        Tentar Novamente
                                    </button>
                                    <button
                                        onClick={onCancel}
                                        className="px-6 py-2.5 bg-black/5 text-black/60 rounded-xl font-bold text-sm hover:bg-black/10 transition-colors"
                                    >
                                        Usar Modelo Pronto
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    )
}
