"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { GalleryProps, GallerySettingsControl, BlockGalleryRenderer } from "../shared/GallerySettingsControl"
import { InlineEditable } from "../shared/InlineEditable"

interface AuthorityProps extends BackgroundProps, PaddingProps, GalleryProps {
    title: string
    content: string
    fontSize: number
    textColor: string
}

export const AuthorityNode = ({
    title,
    content,
    fontSize,
    textColor = "#000000",
    paddingType = "md",
    bgType = "color",
    bgColor = "#ffffff",
    bgGradient = "linear-gradient(135deg, #FF4D00 0%, #FF1F00 100%)",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
    galleryImages = []
}: AuthorityProps) => {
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
            <div className="max-w-2xl">
                <InlineEditable
                    propKey="title"
                    value={title || ""}
                    placeholder="POR QUE NÓS?"
                    as="h2"
                    className="text-[10px] @md:text-xs font-bold uppercase tracking-[0.2em] opacity-30 mb-4 @md:mb-6 font-mono"
                    isSelected={selected}
                />
                <InlineEditable
                    propKey="content"
                    value={content || ""}
                    placeholder="Compartilhe aqui a visão do seu escritório e o diferencial que traz para este projeto específico."
                    as="p"
                    className="opacity-80 font-medium leading-tight tracking-tight whitespace-pre-wrap transition-all @md:text-lg"
                    style={{ fontSize: `${fontSize}px` }}
                    isSelected={selected}
                />
            </div>

            <BlockGalleryRenderer images={galleryImages} />
        </div>
    )
}

const AuthoritySettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as AuthorityProps,
    }));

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
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Conteúdo Principal</label>
                    <span className="text-[10px] font-mono text-black/30">{props.fontSize}px</span>
                </div>

                <input
                    type="range"
                    min="12" max="48" step="1"
                    value={props.fontSize || 24}
                    onChange={(e) => setProp((p) => p.fontSize = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00] mb-4"
                />
                <textarea
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all min-h-[150px] resize-none"
                    value={props.content || ''}
                    onChange={(e) => setProp((p) => (p.content = e.target.value))}
                    placeholder="Descreva o propósito e a visão..."
                />
            </div>

            {/* STYLING CONTROLS */}
            <div className="space-y-0">
                <ColorPickerControl
                    label="Cor do Texto"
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

AuthorityNode.craft = {
    displayName: 'Apresentação do Escritório',
    props: {
        title: 'AUTORIDADE & VISÃO',
        content: '',
        fontSize: 24,
        textColor: '#000000',
        paddingType: 'md',
        bgType: 'color',
        bgColor: '#ffffff',
        bgGradient: 'none',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
        galleryImages: []
    },
    related: {
        settings: AuthoritySettings,
    },
}
