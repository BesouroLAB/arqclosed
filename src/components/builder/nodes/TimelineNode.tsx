"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Clock, Plus, Trash2 } from "lucide-react"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"

export interface TimelineItem {
    id: string
    phase: string
    duration: string
    description: string
}

export interface TimelineProps extends BackgroundProps, PaddingProps {
    title: string
    items: TimelineItem[]
    titleSize?: number
    contentSize?: number
    textColor: string
    accentColor: string
}

export const TimelineNode = ({
    title,
    items,
    titleSize = 28,
    contentSize = 14,
    textColor = "#000000",
    accentColor = "#FF4D00",
    paddingType = "md",
    bgType = "color",
    bgColor = "#ffffff",
    bgGradient = "linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0
}: TimelineProps) => {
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
            className={`w-full ${PADDING_CLASSES[paddingType]} rounded-3xl @md:rounded-[40px] border-2 transition-all ${selected ? "border-[#FF4D00] shadow-[0_20px_40px_rgba(255,77,0,0.05)]" : "border-black/5"}`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <div className="flex flex-col @sm:flex-row @sm:items-center gap-4 mb-8 @md:mb-10">
                <div className="w-10 h-10 @md:w-12 @md:h-12 bg-black/5 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 @md:w-5 @md:h-5 text-black/40" />
                </div>
                <h2
                    className="font-medium tracking-tighter font-['Space_Grotesk']"
                    style={{ fontSize: `clamp(1.25rem, ${titleSize}px, 2rem)`, color: textColor }}
                >
                    {title}
                </h2>
            </div>

            <div className="relative border-l-2 border-dashed border-black/10 ml-4 @md:ml-6 pl-6 @md:pl-8 space-y-8 @md:space-y-12">
                {items && items.length > 0 ? (
                    items.map((item, index) => (
                        <div key={item.id} className="relative">
                            {/* Timeline Dot */}
                            <div
                                className="absolute -left-[35px] @md:-left-[43px] top-1 @md:top-2 w-4 h-4 @md:w-5 @md:h-5 bg-white border-4 rounded-full"
                                style={{ borderColor: accentColor, boxShadow: `0 0 0 4px ${accentColor}20` }}
                            />

                            <div className="bg-black/[0.02] p-5 @md:p-6 rounded-2xl @md:rounded-3xl border border-black/5">
                                <div className="flex flex-col @sm:flex-row @sm:items-center @sm:justify-between gap-2 mb-3">
                                    <h4 className="text-lg @md:text-xl font-bold tracking-tight" style={{ color: textColor }}>{item.phase}</h4>
                                    <span className="bg-white text-black/60 px-3 py-1 rounded-full text-[10px] @md:text-xs font-bold uppercase tracking-widest border border-black/5 shadow-sm inline-block self-start @sm:self-auto">
                                        {item.duration}
                                    </span>
                                </div>
                                <p
                                    className="leading-relaxed"
                                    style={{ fontSize: `${contentSize}px`, color: `${textColor}99` }}
                                >
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-8 text-black/30 text-sm font-medium italic">
                        Nenhuma etapa do cronograma definida. Adicione etapas no painel lateral.
                    </div>
                )}
            </div>

            {selected && (
                <div className="absolute top-4 right-4 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg">
                    Cronograma de Projeto
                </div>
            )}
        </div>
    )
}

const TimelineSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as TimelineProps,
    }))

    const addItem = () => {
        setProp((props: any) => {
            const currentItems = props.items || [];
            props.items = [
                ...currentItems,
                { id: Math.random().toString(36).substr(2, 9), phase: "Nova Etapa", duration: "15 dias", description: "Descrição detalhada do que será entregue nesta etapa." }
            ]
        })
    }

    const updateItem = (id: string, field: keyof TimelineItem, value: string) => {
        setProp((props: any) => {
            const index = props.items.findIndex((i: TimelineItem) => i.id === id)
            if (index !== -1) {
                props.items[index] = { ...props.items[index], [field]: value }
            }
        })
    }

    const removeItem = (id: string) => {
        setProp((props: any) => {
            props.items = props.items.filter((i: TimelineItem) => i.id !== id)
        })
    }

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Título da Seção</label>
                <input
                    type="text"
                    value={props.title}
                    onChange={(e) => setProp((p) => p.title = e.target.value)}
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <label className="block text-xs font-bold text-black/50 uppercase tracking-widest">Fases do Cronograma</label>
                    <button
                        onClick={addItem}
                        className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#FF4D00] hover:bg-[#FF4D00]/10 px-2 py-1 rounded transition-colors"
                    >
                        <Plus className="w-3 h-3" /> Adicionar Etapa
                    </button>
                </div>

                <div className="space-y-4">
                    {props.items && props.items.map((item, idx) => (
                        <div key={item.id} className="p-4 bg-black/5 rounded-2xl border border-black/5 relative group">
                            <button
                                onClick={() => removeItem(item.id)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-black/10 rounded-full flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                            <div className="grid grid-cols-2 gap-3 mb-3">
                                <div>
                                    <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Nome da Etapa</label>
                                    <input
                                        type="text"
                                        value={item.phase}
                                        onChange={(e) => updateItem(item.id, "phase", e.target.value)}
                                        className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Prazo Estimado</label>
                                    <input
                                        type="text"
                                        value={item.duration}
                                        onChange={(e) => updateItem(item.id, "duration", e.target.value)}
                                        placeholder="Ex: 30 dias"
                                        className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                    />
                                </div>
                            </div>
                            <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Descrição</label>
                            <textarea
                                value={item.description}
                                onChange={(e) => updateItem(item.id, "description", e.target.value)}
                                rows={2}
                                className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none resize-none"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 bg-[#FF4D00]/5 rounded-xl border border-[#FF4D00]/10">
                <p className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-1.5">Dica de Conversão</p>
                <p className="text-xs text-black/60 leading-relaxed">
                    Cronogramas muito longos assustam o cliente. Tente focar primeiro nas etapas de projeto e deixe a fase de obra estruturada como "a definir".
                </p>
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

                <ColorPickerControl
                    label="Cor Global do Título/Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />

                <ColorPickerControl
                    label="Cor de Destaque (Bolinha)"
                    value={props.accentColor}
                    onChange={(color) => setProp((p) => p.accentColor = color)}
                />

                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    )
}

TimelineNode.craft = {
    displayName: "Cronograma de Projeto",
    props: {
        title: "CRONOGRAMA ESTIMADO",
        items: [
            { id: "1", phase: "Estudo Preliminar", duration: "15 Dias", description: "Análise de viabilidade e primeiras propostas volumétricas." },
            { id: "2", phase: "Projeto Executivo", duration: "30 Dias", description: "Detalhamentos técnicos completos para orçamento e execução em obra." }
        ],
        titleSize: 28,
        contentSize: 14,
        textColor: '#000000',
        accentColor: '#FF4D00',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#ffffff',
        bgGradient: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
        bgImageUrl: '',
        bgOverlayOpacity: 0
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: TimelineSettings,
    },
}
