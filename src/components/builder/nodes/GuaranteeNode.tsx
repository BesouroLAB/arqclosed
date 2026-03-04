"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { ShieldCheck } from "lucide-react"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { GalleryProps, GallerySettingsControl, BlockGalleryRenderer } from "../shared/GallerySettingsControl"
import { InlineEditable } from "../shared/InlineEditable"

interface GuaranteeProps extends BackgroundProps, PaddingProps, GalleryProps {
    title: string
    content: string
    textColor: string
    iconColor: string
}

export const GuaranteeNode = ({
    title,
    content,
    textColor = "#000000",
    iconColor = "#FF4D00",
    paddingType = "md",
    bgType = "color",
    bgColor = "#F8F8F8",
    bgGradient = "linear-gradient(135deg, #F8F8F8 0%, #E8E8E8 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
    galleryImages = []
}: GuaranteeProps) => {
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
            className={`${PADDING_CLASSES[paddingType]} border-b border-black/5 hover:bg-black/[0.01] transition-colors cursor-move`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <div className="flex flex-col @md:flex-row gap-4 @md:gap-8 @md:items-start">
                <div className="w-12 h-12 @md:w-16 @md:h-16 rounded-2xl bg-black/5 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 @md:w-8 @md:h-8" style={{ color: iconColor }} />
                </div>
                <div>
                    <InlineEditable
                        propKey="title"
                        value={title || ""}
                        placeholder="SEGURANÇA E GARANTIA"
                        as="h2"
                        className="text-[10px] @md:text-xs font-bold uppercase tracking-[0.2em] opacity-30 mb-3 @md:mb-4 font-mono"
                        isSelected={selected}
                    />
                    <InlineEditable
                        propKey="content"
                        value={content || ""}
                        placeholder="Descreva aqui as garantias técnicas, cumprimento de normas e o registro de responsabilidade técnica."
                        as="p"
                        className="text-lg @md:text-xl opacity-70 leading-relaxed max-w-xl whitespace-pre-wrap"
                        isSelected={selected}
                    />
                </div>
            </div>

            <BlockGalleryRenderer images={galleryImages} />
        </div>
    )
}

const GuaranteeSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as GuaranteeProps,
    }));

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
            <div>
                <label className="text-[10px] font-bold text-black/40 uppercase mb-2 block">Conteúdo (Garantias)</label>
                <textarea
                    className="w-full p-3 bg-black/5 border border-black/5 rounded-xl text-sm focus:outline-none focus:border-[#FF4D00]/50 transition-colors min-h-[120px] resize-none"
                    value={props.content || ''}
                    onChange={(e) => setProp((p) => (p.content = e.target.value))}
                    placeholder="Normas, RRT, prazos..."
                />
            </div>

            {/* STYLING CONTROLS */}
            <div className="space-y-0">
                <ColorPickerControl
                    label="Cor do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />
                <ColorPickerControl
                    label="Cor do Ícone"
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

GuaranteeNode.craft = {
    displayName: 'Garantias Técnicas',
    props: {
        title: 'COMPROMISSO & NORMAS',
        content: '',
        textColor: '#000000',
        iconColor: '#FF4D00',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#F8F8F8',
        bgGradient: 'linear-gradient(135deg, #F8F8F8 0%, #E8E8E8 100%)',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
        galleryImages: []
    },
    related: {
        settings: GuaranteeSettings,
    },
}
