"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LayoutTemplate, Sparkles, Wand2, Plus, X, FileUp } from "lucide-react"
import { PdfImportFlow } from "./PdfImportFlow"

export type TemplateChoice = 'BLANK' | 'RESIDENCIAL_PREMIUM' | 'CONSULTORIA_EXPRESS' | 'PAISAGISMO' | 'COMERCIAL' | 'INFANTIL' | 'REFORMA_AMBIENTE'

interface TemplateModalProps {
    isOpen: boolean
    onSelect: (choice: TemplateChoice) => void
    onClose: () => void
}

export function TemplateModal({ isOpen, onSelect, onClose }: TemplateModalProps) {
    const [showPdfImport, setShowPdfImport] = useState(false)

    // Escape key listener to close
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [onClose])

    if (!isOpen) return null

    const content = (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-5xl bg-white rounded-[32px] shadow-2xl overflow-hidden border border-black/5"
                >
                    {/* Header */}
                    <div className="p-8 pb-6 border-b border-black/5 flex items-start justify-between relative bg-gradient-to-br from-white to-black/[0.02]">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-[#FF4D00]/5 rounded-full blur-3xl -ml-20 -mt-20 pointer-events-none" />
                        <div className="relative">
                            <h2 className="text-2xl font-black tracking-tight text-black mb-2">Como deseja começar a proposta?</h2>
                            <p className="text-black/50 text-sm font-medium">
                                Escolha um funil de vendas pronto da ArqClose ou comece do zero.
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 -mr-2 text-black/40 hover:text-black hover:bg-black/5 rounded-full transition-all"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content Grid */}
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#FBFBFB] max-h-[70vh] overflow-y-auto">

                        {/* Option 1: Start from Zero */}
                        <div
                            onClick={() => { onSelect('BLANK'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-black/30 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
                        >
                            <div className="w-12 h-12 bg-black/5 group-hover:bg-black text-black group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <Plus className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Começar do Zero</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Um Canvas limpo para você estruturar o seu próprio funil escolhendo os módulos camada por camada.
                            </p>
                        </div>

                        {/* Option 1.5: Import PDF with AI */}
                        <div
                            onClick={() => setShowPdfImport(true)}
                            className="group flex flex-col p-6 bg-white border border-amber-500/20 hover:border-amber-500 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(245,158,11,0.15)] relative overflow-hidden"
                        >
                            <div className="absolute -top-8 -right-8 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-colors pointer-events-none" />
                            <div className="w-12 h-12 bg-amber-500/10 group-hover:bg-amber-500 text-amber-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors relative z-10">
                                <FileUp className="w-6 h-6" />
                            </div>
                            <div className="relative z-10 flex-1">
                                <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    Novidade · IA
                                </div>
                                <h3 className="text-lg font-bold text-black mb-2 tracking-tight">Importar PDF</h3>
                                <p className="text-xs text-black/50 leading-relaxed font-medium">
                                    Suba a proposta que você já usa em PDF. A IA extrai tudo e monta nos blocos automaticamente.
                                </p>
                            </div>
                        </div>

                        {/* Option 2: Residencial Premium */}
                        <div
                            onClick={() => { onSelect('RESIDENCIAL_PREMIUM'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-[#FF4D00]/20 hover:border-[#FF4D00] rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(255,77,0,0.15)] relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D00]/[0.02] to-transparent pointer-events-none" />
                            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#FF4D00]/10 rounded-full blur-2xl group-hover:bg-[#FF4D00]/20 transition-colors pointer-events-none" />

                            <div className="w-12 h-12 bg-[#FF4D00]/10 group-hover:bg-[#FF4D00] text-[#FF4D00] group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors relative z-10">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <div className="relative z-10 flex-1">
                                <div className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-2">Populares</div>
                                <h3 className="text-lg font-bold text-black mb-2 tracking-tight">Residencial Premium</h3>
                                <p className="text-xs text-black/60 leading-relaxed font-medium">
                                    Funil completo projetado para fechar projetos residenciais de alto padrão. Foco forte em garantias e etapas.
                                </p>
                            </div>
                        </div>

                        {/* Option 3: Consultoria Express */}
                        <div
                            onClick={() => { onSelect('CONSULTORIA_EXPRESS'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-black/30 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
                        >
                            <div className="w-12 h-12 bg-emerald-500/10 group-hover:bg-emerald-500 text-emerald-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <Wand2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Consultoria Express</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Estrutura enxuta e direta para serviços pontuais. Mostre o valor, o investimento e direcione para o fechamento.
                            </p>
                        </div>

                        {/* Option 4: Paisagismo */}
                        <div
                            onClick={() => { onSelect('PAISAGISMO'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-green-500 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(34,197,94,0.15)]"
                        >
                            <div className="w-12 h-12 bg-green-500/10 group-hover:bg-green-500 text-green-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <LayoutTemplate className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Projeto Paisagístico</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Ênfase em imagens do espaço exterior, cronograma de implantação e plantas.
                            </p>
                        </div>

                        {/* Option 5: Comercial / Retail */}
                        <div
                            onClick={() => { onSelect('COMERCIAL'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-blue-500 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)]"
                        >
                            <div className="w-12 h-12 bg-blue-500/10 group-hover:bg-blue-500 text-blue-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <LayoutTemplate className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Comercial / Retail</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Proposta com foco em visual merchandising, iluminação focada em vendas e prazos de retorno.
                            </p>
                        </div>

                        {/* Option 6: Infantil */}
                        <div
                            onClick={() => { onSelect('INFANTIL'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-violet-500 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(139,92,246,0.15)]"
                        >
                            <div className="w-12 h-12 bg-violet-500/10 group-hover:bg-violet-500 text-violet-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <LayoutTemplate className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Quarto Infantil</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Proposta direcionada para projetos lúdicos, com tom caloroso e etapas de aprovação familiar.
                            </p>
                        </div>

                        {/* Option 7: Reforma de Ambiente */}
                        <div
                            onClick={() => { onSelect('REFORMA_AMBIENTE'); onClose(); }}
                            className="group flex flex-col p-6 bg-white border border-black/10 hover:border-orange-500 rounded-2xl cursor-pointer transition-all hover:shadow-[0_10px_40px_rgba(249,115,22,0.15)]"
                        >
                            <div className="w-12 h-12 bg-orange-500/10 group-hover:bg-orange-500 text-orange-600 group-hover:text-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                                <LayoutTemplate className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-black mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Reforma de Ambiente</h3>
                            <p className="text-xs text-black/50 leading-relaxed font-medium">
                                Proposta compacta focada em mudança de apenas um ambiente. Mais objetiva e direta.
                            </p>
                        </div>

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )

    return (
        <>
            {content}
            <AnimatePresence>
                {showPdfImport && (
                    <PdfImportFlow
                        onSuccess={() => {
                            setShowPdfImport(false)
                            onClose()
                        }}
                        onCancel={() => setShowPdfImport(false)}
                    />
                )}
            </AnimatePresence>
        </>
    )
}
