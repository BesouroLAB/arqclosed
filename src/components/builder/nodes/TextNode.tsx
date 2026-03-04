"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { InlineEditable } from "../shared/InlineEditable"

interface TextProps extends BackgroundProps, PaddingProps {
    content: string
    fontSize: number
    textColor: string
    textAlign: "left" | "center" | "right"
}

export const TextNode = ({
    content,
    fontSize = 16,
    textColor = "#000000",
    textAlign = "left",
    paddingType = "md",
    bgType = "color",
    bgColor = "#ffffff",
    bgGradient = "none",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
}: TextProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }));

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
            style={{ ...backgroundStyle, color: textColor, textAlign }}
        >
            <InlineEditable
                propKey="content"
                value={content || ""}
                placeholder="Clique duas vezes para digitar seu texto aqui..."
                as="p"
                className="leading-relaxed whitespace-pre-wrap transition-all max-w-3xl"
                style={{ fontSize: `${fontSize}px` }}
                isSelected={selected}
            />
        </div>
    )
}

const TextSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as TextProps,
    }));

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Conteúdo</label>
                <textarea
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all min-h-[120px] resize-none"
                    value={props.content || ''}
                    onChange={(e) => setProp((p) => (p.content = e.target.value))}
                    placeholder="Seu texto aqui..."
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Tamanho da Fonte</label>
                    <span className="text-[10px] font-mono text-black/30">{props.fontSize}px</span>
                </div>
                <input
                    type="range"
                    min="12" max="48" step="1"
                    value={props.fontSize || 16}
                    onChange={(e) => setProp((p) => p.fontSize = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00]"
                />
            </div>

            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Alinhamento</label>
                <div className="flex gap-2">
                    {(["left", "center", "right"] as const).map((align) => (
                        <button
                            key={align}
                            onClick={() => setProp((p) => p.textAlign = align)}
                            className={`flex-1 p-2 rounded-lg text-xs font-bold uppercase transition-all ${props.textAlign === align
                                    ? "bg-black text-white"
                                    : "bg-black/5 text-black/40 hover:bg-black/10"
                                }`}
                        >
                            {align === "left" ? "Esq" : align === "center" ? "Centro" : "Dir"}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-0 pt-4 border-t border-black/5">
                <ColorPickerControl
                    label="Cor do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />
                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    );
};

TextNode.craft = {
    displayName: 'Texto Livre',
    props: {
        content: '',
        fontSize: 16,
        textColor: '#000000',
        textAlign: 'left',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#ffffff',
        bgGradient: 'none',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
    },
    related: {
        settings: TextSettings,
    },
}
