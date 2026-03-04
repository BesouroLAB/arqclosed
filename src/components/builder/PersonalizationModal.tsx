"use client"

import React, { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Palette, ImageIcon, Building2, ArrowRight, Sparkles, X } from "lucide-react"

interface PersonalizationData {
    logoUrl: string
    companyName: string
    primaryColor: string
    secondaryColor: string
    coverImageUrl: string
}

interface PersonalizationModalProps {
    isOpen: boolean
    craftjsState: string
    onApply: (personalizedState: string) => void
    onSkip: (originalState: string) => void
    onCancel: () => void
}

function applyBrandToCraftState(stateJson: string, brand: PersonalizationData): string {
    try {
        const state = JSON.parse(stateJson)
        const defaultAccent = "#FF4D00"
        const defaultDark = "#000000"

        for (const nodeId of Object.keys(state)) {
            if (nodeId === "ROOT") continue

            const node = state[nodeId]
            const resolvedName = node?.type?.resolvedName
            if (!resolvedName || !node.props) continue

            switch (resolvedName) {
                case "AwarenessNode":
                    if (brand.coverImageUrl) {
                        node.props.coverImage = brand.coverImageUrl
                    }
                    if (brand.logoUrl) {
                        node.props.logoUrl = brand.logoUrl
                        node.props.showLogo = true
                    }
                    break

                case "BrandingNode":
                    if (brand.logoUrl) node.props.logoUrl = brand.logoUrl
                    if (brand.companyName) node.props.companyName = brand.companyName
                    if (brand.primaryColor) node.props.primaryColor = brand.primaryColor
                    if (brand.secondaryColor) node.props.secondaryColor = brand.secondaryColor
                    break

                case "AuthorityNode":
                case "ScopeNode":
                case "GuaranteeNode":
                case "MethodologyNode":
                case "TimelineNode":
                case "TestimonialNode":
                    if (brand.primaryColor && node.props.iconColor === defaultAccent) {
                        node.props.iconColor = brand.primaryColor
                    }
                    if (brand.primaryColor && node.props.accentColor === defaultAccent) {
                        node.props.accentColor = brand.primaryColor
                    }
                    if (brand.primaryColor && node.props.numberColor === defaultAccent) {
                        node.props.numberColor = brand.primaryColor
                    }
                    break

                case "InvestmentNode":
                    if (brand.secondaryColor) {
                        node.props.bgColor = brand.secondaryColor
                    }
                    break

                case "ClosingNode":
                    if (brand.secondaryColor) {
                        node.props.buttonBgColor = brand.secondaryColor
                    }
                    break
            }
        }

        return JSON.stringify(state)
    } catch (e) {
        console.error("Failed to apply brand:", e)
        return stateJson
    }
}

export const PersonalizationModal = ({
    isOpen,
    craftjsState,
    onApply,
    onSkip,
    onCancel,
}: PersonalizationModalProps) => {
    const [brand, setBrand] = useState<PersonalizationData>({
        logoUrl: "",
        companyName: "",
        primaryColor: "#FF4D00",
        secondaryColor: "#000000",
        coverImageUrl: "",
    })
    const logoInputRef = useRef<HTMLInputElement>(null)
    const coverInputRef = useRef<HTMLInputElement>(null)

    if (!isOpen) return null

    const handleFileUpload = (
        e: React.ChangeEvent<HTMLInputElement>,
        field: "logoUrl" | "coverImageUrl"
    ) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onloadend = () => {
            setBrand((prev) => ({ ...prev, [field]: reader.result as string }))
        }
        reader.readAsDataURL(file)
    }

    const handleApply = () => {
        const personalized = applyBrandToCraftState(craftjsState, brand)
        onApply(personalized)
    }

    const hasAnyBrand = brand.logoUrl || brand.companyName || brand.coverImageUrl ||
        brand.primaryColor !== "#FF4D00" || brand.secondaryColor !== "#000000"

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-xl mx-4 overflow-hidden"
            >
                {/* Header */}
                <div className="p-6 pb-0 flex items-start justify-between">
                    <div>
                        <div className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-2 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Etapa 2 de 3
                        </div>
                        <h2 className="text-xl font-black tracking-tight text-black">
                            Personalização Rápida
                        </h2>
                        <p className="text-sm text-black/40 mt-1">
                            Aplique sua identidade em todos os blocos de uma vez.
                        </p>
                    </div>
                    <button
                        onClick={onCancel}
                        className="p-2 text-black/30 hover:text-black/60 transition-colors rounded-lg hover:bg-black/5"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-5">
                    {/* Logo Upload */}
                    <div>
                        <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-2 block">
                            Logo do Escritório
                        </label>
                        <div className="flex items-center gap-4">
                            <div
                                onClick={() => logoInputRef.current?.click()}
                                className="w-16 h-16 rounded-2xl border-2 border-dashed border-black/10 hover:border-[#FF4D00]/40 flex items-center justify-center cursor-pointer transition-colors bg-black/[0.02] hover:bg-[#FF4D00]/[0.02] overflow-hidden shrink-0"
                            >
                                {brand.logoUrl ? (
                                    <img src={brand.logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
                                ) : (
                                    <Upload className="w-5 h-5 text-black/20" />
                                )}
                            </div>
                            <input
                                ref={logoInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileUpload(e, "logoUrl")}
                                className="hidden"
                            />
                            <input
                                type="text"
                                value={brand.companyName}
                                onChange={(e) => setBrand((p) => ({ ...p, companyName: e.target.value }))}
                                placeholder="Nome do Escritório"
                                className="flex-1 bg-black/[0.03] border border-transparent rounded-xl px-4 py-3 text-sm font-bold text-black placeholder:text-black/25 outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/10 transition-all"
                            />
                        </div>
                    </div>

                    {/* Cover Image */}
                    <div>
                        <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-2 block">
                            Imagem de Capa
                        </label>
                        <div
                            onClick={() => coverInputRef.current?.click()}
                            className="group relative w-full h-32 rounded-2xl border-2 border-dashed border-black/10 hover:border-[#FF4D00]/40 flex items-center justify-center cursor-pointer transition-colors overflow-hidden"
                        >
                            {brand.coverImageUrl ? (
                                <>
                                    <img src={brand.coverImageUrl} alt="Capa" className="absolute inset-0 w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">Trocar imagem</span>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center">
                                    <ImageIcon className="w-6 h-6 text-black/15 mx-auto mb-2" />
                                    <p className="text-xs text-black/25 font-bold">Clique para subir a capa</p>
                                    <p className="text-[10px] text-black/15">Foto do projeto, render, terreno...</p>
                                </div>
                            )}
                        </div>
                        <input
                            ref={coverInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, "coverImageUrl")}
                            className="hidden"
                        />
                    </div>

                    {/* Color Palette */}
                    <div>
                        <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-2 block">
                            Paleta de Cores
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-3 p-3 rounded-xl border border-black/[0.06] bg-white">
                                <input
                                    type="color"
                                    value={brand.primaryColor}
                                    onChange={(e) => setBrand((p) => ({ ...p, primaryColor: e.target.value }))}
                                    className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                                />
                                <div>
                                    <p className="text-xs font-bold text-black/60">Cor Primária</p>
                                    <p className="text-[10px] font-mono text-black/30">{brand.primaryColor}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-xl border border-black/[0.06] bg-white">
                                <input
                                    type="color"
                                    value={brand.secondaryColor}
                                    onChange={(e) => setBrand((p) => ({ ...p, secondaryColor: e.target.value }))}
                                    className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                                />
                                <div>
                                    <p className="text-xs font-bold text-black/60">Cor Secundária</p>
                                    <p className="text-[10px] font-mono text-black/30">{brand.secondaryColor}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                        <button
                            onClick={() => onSkip(craftjsState)}
                            className="flex-1 px-6 py-3.5 bg-black/[0.04] text-black/50 rounded-xl font-bold text-sm hover:bg-black/[0.08] transition-colors"
                        >
                            Pular Etapa
                        </button>
                        <button
                            onClick={handleApply}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white rounded-xl font-bold text-sm hover:bg-[#FF4D00] transition-colors"
                        >
                            {hasAnyBrand ? "Aplicar e Abrir Editor" : "Abrir Editor"}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
