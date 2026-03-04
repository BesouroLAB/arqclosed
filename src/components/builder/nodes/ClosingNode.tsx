"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { ArrowRight } from "lucide-react"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { InlineEditable } from "../shared/InlineEditable"

interface ClosingProps extends BackgroundProps, PaddingProps {
    title: string
    ctaText: string
    ctaUrl?: string
    titleColor: string
    buttonBgColor: string
    buttonTextColor: string
}

export const ClosingNode = ({
    title,
    ctaText,
    ctaUrl,
    titleColor = "#000000",
    buttonBgColor = "#000000",
    buttonTextColor = "#ffffff",
    paddingType = "xl",
    bgType = "color",
    bgColor = "#ffffff",
    bgGradient = "linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0
}: ClosingProps) => {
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
            className={`${PADDING_CLASSES[paddingType]} flex flex-col items-center text-center border-b border-black/5 group cursor-move transition-colors`}
            style={backgroundStyle}
        >
            <InlineEditable
                propKey="title"
                value={title || ""}
                placeholder="Pronto para tirar este projeto do papel?"
                as="h2"
                className="text-3xl @md:text-4xl @lg:text-5xl font-bold tracking-tighter mb-8 @md:mb-10 max-w-xl"
                style={{ color: titleColor }}
                isSelected={selected}
            />

            <button
                onClick={() => {
                    if (ctaUrl) window.open(ctaUrl, '_blank')
                }}
                className="flex items-center gap-3 px-8 @md:px-10 py-4 @md:py-5 rounded-full text-base @md:text-lg font-bold tracking-tight hover:opacity-90 transition-all shadow-2xl shadow-black/20 group-hover:scale-105 active:scale-95"
                style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            >
                <InlineEditable
                    propKey="ctaText"
                    value={ctaText || ""}
                    placeholder="Aprovar Proposta Agora"
                    as="span"
                    className="truncate max-w-[200px] @md:max-w-none"
                    isSelected={selected}
                />
                <ArrowRight className="w-4 h-4 @md:w-5 @md:h-5 shrink-0" />
            </button>

            <div
                className="mt-8 text-xs font-mono uppercase tracking-widest opacity-30"
                style={{ color: titleColor }}
            >
                FECHAMENTO / ITEM FINAL
            </div>
        </div>
    )
}

const ClosingSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as ClosingProps,
    }));

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/40 uppercase mb-2 block">Título de Fechamento</label>
                <textarea
                    className="w-full p-3 bg-black/5 border border-black/5 rounded-xl text-sm focus:outline-none focus:border-[#FF4D00]/50 transition-colors min-h-[80px] resize-none"
                    value={props.title || ''}
                    onChange={(e) => setProp((p) => (p.title = e.target.value))}
                />
            </div>
            <div>
                <label className="text-[10px] font-bold text-black/40 uppercase mb-2 block">Texto do Botão (CTA)</label>
                <input
                    className="w-full p-3 bg-black/5 border border-black/5 rounded-xl text-sm focus:outline-none focus:border-[#FF4D00]/50 transition-colors"
                    type="text"
                    value={props.ctaText || ''}
                    onChange={(e) => setProp((p) => (p.ctaText = e.target.value))}
                />
            </div>
            <div>
                <label className="text-[10px] font-bold text-black/40 uppercase mb-2 block">Link de Destino (Opcional)</label>
                <input
                    className="w-full p-3 bg-black/5 border border-black/5 rounded-xl text-sm focus:outline-none focus:border-[#FF4D00]/50 transition-colors"
                    type="text"
                    value={props.ctaUrl || ''}
                    onChange={(e) => setProp((p) => (p.ctaUrl = e.target.value))}
                    placeholder="https://wa.me/..."
                />
            </div>

            {/* STYLING CONTROLS */}
            <div className="pt-4 border-t border-black/5 space-y-0">
                <ColorPickerControl
                    label="Cor do Título"
                    value={props.titleColor}
                    onChange={(color) => setProp((p) => p.titleColor = color)}
                />
                <ColorPickerControl
                    label="Cor do Botão (Fundo)"
                    value={props.buttonBgColor}
                    onChange={(color) => setProp((p) => p.buttonBgColor = color)}
                />
                <ColorPickerControl
                    label="Cor do Botão (Texto)"
                    value={props.buttonTextColor}
                    onChange={(color) => setProp((p) => p.buttonTextColor = color)}
                />

                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    );
};

ClosingNode.craft = {
    displayName: 'Assinatura / CTA',
    props: {
        title: 'VAMOS COMEÇAR?',
        ctaText: 'Aprovar Orçamento',
        ctaUrl: '',
        titleColor: '#000000',
        buttonBgColor: '#000000',
        buttonTextColor: '#ffffff',
        paddingType: 'xl',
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
        settings: ClosingSettings,
    },
}
