"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Component, Plus, Trash2 } from "lucide-react"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { GalleryProps, GallerySettingsControl, BlockGalleryRenderer } from "../shared/GallerySettingsControl"

export interface MethodologyStep {
    id: string
    title: string
    description: string
    icon?: React.ReactNode // Optional visual cue
}

export interface MethodologyProps extends BackgroundProps, PaddingProps, GalleryProps {
    title: string
    subtitle: string
    steps: MethodologyStep[]
    titleSize?: number
    contentSize?: number
    textColor: string
    cardBgColor: string
    cardTextColor: string
    numberColor: string
    numberBgColor: string
}

export const MethodologyNode = ({
    title,
    subtitle,
    steps,
    titleSize = 28,
    contentSize = 14,
    textColor = "#ffffff",
    cardBgColor = "rgba(255,255,255,0.05)",
    cardTextColor = "#ffffff",
    numberColor = "#FF4D00",
    numberBgColor = "rgba(255,77,0,0.2)",
    paddingType = "md",
    bgType = "color",
    bgColor = "#111111",
    bgGradient = "linear-gradient(135deg, #111111 0%, #000000 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
    galleryImages = []
}: MethodologyProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }))

    // Determine the background style based on bgType
    let backgroundStyle: React.CSSProperties = {}
    if (bgType === "color") backgroundStyle.backgroundColor = bgColor
    else if (bgType === "gradient") backgroundStyle.background = bgGradient
    else if (bgType === "image" && bgImageUrl) {
        backgroundStyle.backgroundImage = `linear-gradient(rgba(0,0,0,${bgOverlayOpacity / 100}), rgba(0,0,0,${bgOverlayOpacity / 100})), url(${bgImageUrl})`
        backgroundStyle.backgroundSize = "cover"
        backgroundStyle.backgroundPosition = "center"
    }

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)) }}
            className={`w-full ${PADDING_CLASSES[paddingType]} rounded-3xl @md:rounded-[40px] border-2 transition-all ${selected ? "border-[#FF4D00] shadow-[0_20px_40px_rgba(255,77,0,0.1)]" : "border-transparent"}`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <div className="text-center mb-6 @md:mb-12">
                <h2
                    className="font-medium tracking-tighter font-['Space_Grotesk'] mb-2 @md:mb-3"
                    style={{ fontSize: `clamp(1.25rem, ${titleSize}px, 2.25rem)`, color: textColor }}
                >
                    {title}
                </h2>
                <p className="opacity-50 text-xs @md:text-sm max-w-xl mx-auto" style={{ color: `${textColor}80` }}>{subtitle}</p>
            </div>

            <div className="grid grid-cols-1 @md:grid-cols-3 gap-4 @md:gap-6">
                {steps && steps.length > 0 ? (
                    steps.map((step, index) => (
                        <div key={step.id} className="p-5 @md:p-6 rounded-2xl @md:rounded-3xl border border-white/10 hover:border-white/20 transition-colors" style={{ backgroundColor: cardBgColor }}>
                            <div className="flex items-center gap-3 mb-3 @md:mb-4">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs @md:text-sm shrink-0"
                                    style={{ color: numberColor, backgroundColor: numberBgColor }}
                                >
                                    {index + 1}
                                </div>
                                <h4 className="text-base @md:text-lg font-bold tracking-tight" style={{ color: cardTextColor }}>{step.title}</h4>
                            </div>
                            <p className="opacity-60 text-xs @md:text-sm leading-relaxed" style={{ color: cardTextColor }}>
                                {step.description}
                            </p>
                        </div>
                    ))
                ) : (
                    <div className="col-span-3 py-12 text-center text-white/30 text-sm font-medium italic bg-white/5 rounded-3xl border border-dashed border-white/10">
                        Nenhuma etapa metodológica definida. Adicione passos no painel lateral.
                    </div>
                )}
            </div>

            {selected && (
                <div className="absolute top-4 right-4 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg">
                    Método de Trabalho
                </div>
            )}
        </div>
    )
}

const MethodologySettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as MethodologyProps,
    }))

    const addStep = () => {
        setProp((props: any) => {
            const currentSteps = props.steps || [];
            if (currentSteps.length >= 6) return; // Limit to 6 steps for layout sanity
            props.steps = [
                ...currentSteps,
                { id: Math.random().toString(36).substr(2, 9), title: "Nova Etapa", description: "Descreva o que acontece nesta fase do workflow." }
            ]
        })
    }

    const updateStep = (id: string, field: keyof MethodologyStep, value: string) => {
        setProp((props: any) => {
            const index = props.steps.findIndex((s: MethodologyStep) => s.id === id)
            if (index !== -1) {
                props.steps[index] = { ...props.steps[index], [field]: value }
            }
        })
    }

    const removeStep = (id: string) => {
        setProp((props: any) => {
            props.steps = props.steps.filter((s: MethodologyStep) => s.id !== id)
        })
    }

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2">Título Principal</label>
                <input
                    type="text"
                    value={props.title}
                    onChange={(e) => setProp((p) => p.title = e.target.value)}
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div>
                <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2">Subtítulo Explicativo</label>
                <textarea
                    value={props.subtitle}
                    onChange={(e) => setProp((p) => p.subtitle = e.target.value)}
                    rows={2}
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none resize-none"
                />
            </div>

            <div className="pt-4 border-t border-black/5">
                <div className="flex items-center justify-between mb-4">
                    <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest">Passos do Workflow</label>
                    <button
                        onClick={addStep}
                        disabled={props.steps?.length >= 6}
                        className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#FF4D00] hover:bg-[#FF4D00]/10 px-2 py-1 rounded transition-colors disabled:opacity-50"
                    >
                        <Plus className="w-3 h-3" /> Adicionar Passo
                    </button>
                </div>

                <div className="space-y-4">
                    {props.steps && props.steps.map((step, idx) => (
                        <div key={step.id} className="p-4 bg-black/5 rounded-2xl border border-black/5 relative group">
                            <button
                                onClick={() => removeStep(step.id)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-black/10 rounded-full flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>

                            <div className="mb-3">
                                <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Nome do Passo</label>
                                <input
                                    type="text"
                                    value={step.title}
                                    onChange={(e) => updateStep(step.id, "title", e.target.value)}
                                    className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Descrição Curta</label>
                                <textarea
                                    value={step.description}
                                    onChange={(e) => updateStep(step.id, "description", e.target.value)}
                                    rows={2}
                                    className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none resize-none"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* STYLING CONTROLS */}
            <div className="pt-4 border-t border-black/5 space-y-0">
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Tamanho Título</label>
                        <input
                            type="number"
                            value={props.titleSize}
                            onChange={(e) => setProp((p) => p.titleSize = parseInt(e.target.value))}
                            className="w-full p-2 bg-black/5 rounded-xl text-xs outline-none focus:border-[#FF4D00] border border-transparent"
                        />
                    </div>
                </div>

                {/* Colors block */}
                <ColorPickerControl
                    label="Cor Global do Título/Subtítulo"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />

                <ColorPickerControl
                    label="Cor de Fundo do Card"
                    value={props.cardBgColor}
                    onChange={(color) => setProp((p) => p.cardBgColor = color)}
                />
                <ColorPickerControl
                    label="Cor do Texto do Card"
                    value={props.cardTextColor}
                    onChange={(color) => setProp((p) => p.cardTextColor = color)}
                />

                <ColorPickerControl
                    label="Cor do Ícone Redondo"
                    value={props.numberBgColor}
                    onChange={(color) => setProp((p) => p.numberBgColor = color)}
                />
                <ColorPickerControl
                    label="Cor do Número do Ícone"
                    value={props.numberColor}
                    onChange={(color) => setProp((p) => p.numberColor = color)}
                />

                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
                <GallerySettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    )
}

MethodologyNode.craft = {
    displayName: 'Metodologia de Trabalho',
    props: {
        title: "COMO TRABALHAMOS",
        subtitle: "Nosso processo é estruturado para garantir previsibilidade e alta qualidade estética, do primeiro rascunho até a entrega da chave.",
        steps: [
            { id: "step1", title: "Briefing & Conceito", description: "Imersão nas suas necessidades e desenvolvimento do moodboard inicial." },
            { id: "step2", title: "Estudo Preliminar", description: "Apresentação da volumetria, plantas de layout e imagens 3D fotorrealistas." },
            { id: "step3", title: "Projeto Executivo", description: "Detalhamento milimétrico de marcenaria, iluminação e compatibilizações." },
            { id: "4", title: "ENTREGA FINAL", description: "O clímax do nosso trabalho conjunto..." }
        ],
        galleryImages: [],
        titleSize: 28,
        contentSize: 14,
        textColor: '#ffffff',
        cardBgColor: 'rgba(255,255,255,0.05)',
        cardTextColor: '#ffffff',
        numberColor: '#FF4D00',
        numberBgColor: 'rgba(255,77,0,0.2)',
        paddingType: 'lg',
        bgType: 'color',
        bgColor: '#111111',
        bgGradient: 'linear-gradient(135deg, #111111 0%, #000000 100%)',
        bgImageUrl: '',
        bgOverlayOpacity: 0
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: MethodologySettings,
    },
}
