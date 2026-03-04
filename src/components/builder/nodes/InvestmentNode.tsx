"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Sparkles, Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { GalleryProps, GallerySettingsControl, BlockGalleryRenderer } from "../shared/GallerySettingsControl"
import { InlineEditable } from "../shared/InlineEditable"

interface InvestmentItem {
    id: string
    nome: string
    preco: number
}

interface InvestmentProps extends BackgroundProps, PaddingProps, GalleryProps {
    title: string
    items: InvestmentItem[]
    paymentConditions: string
    conditionsFontSize: number
    textColor: string
}

export const InvestmentNode = ({
    title,
    items,
    paymentConditions,
    conditionsFontSize,
    textColor = "#ffffff",
    paddingType = "md",
    bgType = "color",
    bgColor = "#000000",
    bgGradient = "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
    galleryImages = []
}: InvestmentProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }));

    const total = items?.reduce((acc, item) => acc + item.preco, 0) || 0;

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
            className={`${PADDING_CLASSES[paddingType]} border-b border-black/5 transition-colors cursor-move relative overflow-hidden`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF4D00] to-black" />

            <h2 className="text-[10px] @md:text-xs font-bold uppercase tracking-[0.3em] opacity-50 mb-8 @md:mb-12 font-mono flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#FF4D00]" />
                <InlineEditable
                    propKey="title"
                    value={title || ""}
                    placeholder="INVESTIMENTO E CONDIÇÕES"
                    as="span"
                    isSelected={selected}
                />
            </h2>

            <div className="grid grid-cols-1 @md:grid-cols-2 gap-8 @md:gap-12 items-start">
                <div className="space-y-4 @md:space-y-6">
                    {items?.length > 0 ? items.map((item) => (
                        <div key={item.id} className="flex justify-between items-end border-b border-white/10 pb-2 group/price transition-colors hover:border-[#FF4D00]/50">
                            <span className="opacity-80 text-sm font-medium uppercase tracking-wider">{item.nome}</span>
                            <span className="text-xl font-bold font-mono">
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.preco)}
                            </span>
                        </div>
                    )) : (
                        <div className="py-4 opacity-20 italic text-sm">Nenhum item de preço definido.</div>
                    )}

                    <div className="pt-4 flex flex-col @md:flex-row @md:justify-between @md:items-baseline gap-2">
                        <span className="text-[10px] @md:text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00]">VALOR TOTAL</span>
                        <div className="text-3xl @md:text-4xl @lg:text-5xl font-bold tracking-tighter">
                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 p-6 @md:p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-3 @md:mb-4 font-mono">CONDIÇÕES DE PAGAMENTO</h4>
                    <p
                        className="opacity-90 leading-snug whitespace-pre-wrap transition-all"
                        style={{ fontSize: `${conditionsFontSize}px` }}
                    >
                        {paymentConditions || "A combinar..."}
                    </p>
                </div>
            </div>

            <BlockGalleryRenderer images={galleryImages} />
        </div>
    )
}

const InvestmentSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as InvestmentProps,
    }));

    const addItem = () => {
        setProp((p) => {
            p.items = [...(p.items || []), { id: nanoid(), nome: 'Item', preco: 0 }];
        });
    };

    const updateItem = (id: string, field: string, value: any) => {
        setProp((p) => {
            p.items = p.items.map((item: InvestmentItem) =>
                item.id === id ? { ...item, [field]: value } : item
            );
        });
    };

    const removeItem = (id: string) => {
        setProp((p) => {
            p.items = p.items.filter((item: InvestmentItem) => item.id !== id);
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/40 uppercase mb-2 block">Título da Seção</label>
                <input
                    className="w-full p-3 bg-black/5 border border-black/5 rounded-xl text-sm focus:outline-none focus:border-[#FF4D00]/50 transition-colors"
                    type="text"
                    value={props.title || ''}
                    onChange={(e) => setProp((p) => (p.title = e.target.value))}
                />
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-black/40 uppercase block">Itens de Investimento</label>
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
                            placeholder="Ex: Estudo Preliminar"
                        />
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-black/40 font-mono">R$</span>
                            <input
                                className="flex-1 bg-transparent text-sm focus:outline-none font-mono"
                                type="number"
                                value={item.preco}
                                onChange={(e) => updateItem(item.id, 'preco', Number(e.target.value))}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Tamanho da Fonte (Condições)</label>
                    <span className="text-[10px] font-mono text-black/30">{props.conditionsFontSize}px</span>
                </div>
                <input
                    type="range"
                    min="14" max="32" step="1"
                    value={props.conditionsFontSize || 18}
                    onChange={(e) => setProp((p) => p.conditionsFontSize = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00] mb-4"
                />

                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Condições de Pagamento</label>
                <textarea
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all min-h-[100px] resize-none"
                    value={props.paymentConditions || ''}
                    onChange={(e) => setProp((p) => (p.paymentConditions = e.target.value))}
                    placeholder="Ex: 40% entrada + 60% entrega..."
                />
            </div>

            {/* STYLING CONTROLS */}
            <div className="space-y-0">
                <ColorPickerControl
                    label="Cor Global do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />

                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
                <GallerySettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    );
};

InvestmentNode.craft = {
    displayName: 'Investimento / Preços',
    props: {
        title: 'VALORES & CONDIÇÕES',
        items: [],
        paymentConditions: '',
        conditionsFontSize: 18,
        textColor: '#ffffff',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#000000',
        bgGradient: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
        galleryImages: []
    },
    related: {
        settings: InvestmentSettings,
    },
}
