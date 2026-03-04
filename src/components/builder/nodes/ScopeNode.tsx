"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Check, Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { GalleryProps, GallerySettingsControl, BlockGalleryRenderer } from "../shared/GallerySettingsControl"
import { InlineEditable } from "../shared/InlineEditable"

export interface ScopeItem {
    id: string
    nome: string
    description?: string
}

export interface ScopeProps extends BackgroundProps, PaddingProps, GalleryProps {
    title: string
    items: ScopeItem[]
    baseFontSize: number
    textColor: string
    iconColor: string
}

export const ScopeNode = ({
    title,
    items,
    baseFontSize = 14,
    textColor = "#000000",
    iconColor = "#FF4D00",
    paddingType = "md",
    bgType = "color",
    bgColor = "#ffffff",
    bgGradient = "linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
    galleryImages = []
}: ScopeProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }));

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
            ref={ref => { if (ref) connect(drag(ref)) }}
            className={`${PADDING_CLASSES[paddingType]} border-b border-black/5 transition-colors cursor-move`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <InlineEditable
                propKey="title"
                value={title || ""}
                placeholder="O QUE SERÁ ENTREGUE"
                as="h2"
                className="text-[10px] @md:text-xs font-bold uppercase tracking-[0.2em] opacity-30 mb-6 @md:mb-10 font-mono"
                isSelected={selected}
            />

            <div>
                <div className="grid grid-cols-1 @md:grid-cols-2 gap-x-12 gap-y-6 @md:gap-y-8">
                    {items?.length > 0 ? items.map((item) => (
                        <div key={item.id} className="group/item">
                            <div className="flex items-start gap-4 mb-2">
                                <div
                                    className="mt-1 w-5 h-5 rounded-full flex items-center justify-center transition-colors"
                                    style={{ backgroundColor: `${iconColor}20`, color: iconColor }}
                                >
                                    <Check className="w-3 h-3" />
                                </div>
                                <h2 className="text-lg font-bold tracking-tight">
                                    {item.nome}
                                </h2>
                            </div>
                            <p
                                className="pl-9 opacity-50 leading-relaxed whitespace-pre-wrap transition-all @md:text-base"
                                style={{ fontSize: `${baseFontSize}px` }}
                            >
                                {item.description}
                            </p>
                        </div>
                    )) : (
                        <p className="opacity-30 italic col-span-2">
                            Nenhum item de escopo adicionado. Use as configurações ao lado para popular.
                        </p>
                    )}
                </div>

                <BlockGalleryRenderer images={galleryImages} />
            </div>
        </div>
    )
}

const ScopeSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as ScopeProps,
    }));

    const addItem = () => {
        setProp((props: any) => {
            props.items = [...(props.items || []), { id: nanoid(), nome: 'Nova Etapa', description: '' }];
        });
    };

    const updateItem = (id: string, field: string, value: string) => {
        setProp((props: any) => {
            props.items = props.items.map((item: any) =>
                item.id === id ? { ...item, [field]: value } : item
            );
        });
    };

    const removeItem = (id: string) => {
        setProp((props: any) => {
            props.items = props.items.filter((item: any) => item.id !== id);
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Título da Seção</label>
                <input
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-bold text-black"
                    type="text"
                    value={props.title || ''}
                    onChange={(e) => setProp((p) => (p.title = e.target.value))}
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Tamanho da Fonte (Descrições)</label>
                    <span className="text-[10px] font-mono text-black/30">{props.baseFontSize}px</span>
                </div>
                <input
                    type="range"
                    min="12" max="24" step="1"
                    value={props.baseFontSize || 14}
                    onChange={(e) => setProp((p) => p.baseFontSize = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00]"
                />
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-black/40 uppercase block">Itens do Escopo</label>
                    <button
                        onClick={addItem}
                        className="text-[#FF4D00] hover:bg-[#FF4D00]/10 p-1.5 rounded-lg transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                {props.items?.map((item: any) => (
                    <div key={item.id} className="p-4 bg-black/5 rounded-2xl border border-black/5 space-y-3 relative group">
                        <button
                            onClick={() => removeItem(item.id)}
                            className="absolute top-2 right-2 text-black/20 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-all"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <input
                            className="w-full bg-transparent font-bold text-sm focus:outline-none border-b border-transparent focus:border-[#FF4D00]/20 pb-1"
                            value={item.nome}
                            onChange={(e) => updateItem(item.id, 'nome', e.target.value)}
                            placeholder="Nome da etapa"
                        />
                        <textarea
                            className="w-full bg-transparent text-xs text-black/60 focus:outline-none resize-none min-h-[60px]"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                            placeholder="Descrição detalhada..."
                        />
                    </div>
                ))}
            </div>

            {/* STYLING CONTROLS */}
            <div className="space-y-0 pt-4 border-t border-black/5">
                <ColorPickerControl
                    label="Cor do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />
                <ColorPickerControl
                    label="Cor dos Ícones (Check)"
                    value={props.iconColor}
                    onChange={(color) => setProp((p) => p.iconColor = color)}
                />

                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
                <GallerySettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    );
};

ScopeNode.craft = {
    displayName: 'Escopo do Projeto',
    props: {
        title: 'ESCOPO DETALHADO',
        items: [],
        baseFontSize: 14,
        textColor: '#000000',
        iconColor: '#FF4D00',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#ffffff',
        bgGradient: 'none',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
        galleryImages: []
    },
    related: {
        settings: ScopeSettings,
    },
}
