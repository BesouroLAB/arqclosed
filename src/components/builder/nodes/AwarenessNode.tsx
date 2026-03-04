"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { motion } from "framer-motion"
import { Upload } from "lucide-react"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { InlineEditable } from "../shared/InlineEditable"

interface AwarenessProps {
    projectTitle?: string
    clientName?: string
    coverImage?: string
    coverHeight?: number
    titleSize?: number
    subtitleSize?: number
    textColor?: string
    logoUrl?: string
    showLogo?: boolean
    isFullCover?: boolean
}

export const AwarenessNode = ({
    projectTitle,
    clientName,
    coverImage,
    coverHeight = 700,
    titleSize = 80,
    subtitleSize = 24,
    textColor = "#ffffff",
    isFullCover = false,
    showLogo = false,
    logoUrl = ""
}: AwarenessProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }));

    return (
        <div
            ref={ref => { if (ref) connect(drag(ref)) }}
            className={`w-full relative flex flex-col justify-end p-6 @md:p-16 overflow-hidden group border-b border-black/5 ${selected ? "ring-2 ring-[#FF4D00]" : ""}`}
            style={{ minHeight: `${coverHeight}px` }}
        >
            {/* Background Image */}
            <div
                className={`absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 ${isFullCover ? 'z-0' : ''}`}
                style={{
                    backgroundImage: `url(${coverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop'})`
                }}
            />

            {/* Logo Overlay */}
            {showLogo && logoUrl && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-8 left-8 @md:top-12 @md:left-12 z-20"
                >
                    <img src={logoUrl} alt="Logo" className="h-10 @md:h-14 object-contain brightness-0 invert" />
                </motion.div>
            )}

            {/* Dark Overlays for Text Readability - Hidden if full cover mode and user wants it clean */}
            {!isFullCover && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80" />
                    <div className="absolute inset-0 bg-black/20" /> {/* base dim */}
                </>
            )}

            {/* Content Area */}
            {!isFullCover && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 w-full max-w-4xl"
                >
                    {/* Eyebrow Label */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 @md:w-12 h-[2px] bg-[#FF4D00]" />
                        <p className="text-[#FF4D00] font-mono text-[10px] @md:text-xs font-bold uppercase tracking-[0.3em]">
                            Projeto Exclusivo
                        </p>
                    </div>

                    {/* H1 - Title (Inline Editable) */}
                    <InlineEditable
                        propKey="projectTitle"
                        value={projectTitle || ""}
                        placeholder="Título do Projeto"
                        as="h1"
                        className="font-black tracking-tighter mb-4 @md:mb-6 leading-[1.05] drop-shadow-xl"
                        style={{
                            fontSize: `clamp(2.5rem, ${titleSize}px, 8rem)`,
                            color: textColor
                        }}
                        isSelected={selected}
                    />

                    {/* H2 - Subtitle / Client (Inline Editable) */}
                    <div
                        className="font-light tracking-tight flex items-center gap-3 @md:gap-4"
                        style={{
                            fontSize: `clamp(1.125rem, ${subtitleSize}px, 2.25rem)`,
                            color: `${textColor}cc`
                        }}
                    >
                        Para: <InlineEditable
                            propKey="clientName"
                            value={clientName || ""}
                            placeholder="Nome do Cliente"
                            as="span"
                            className="font-medium"
                            style={{ color: textColor }}
                            isSelected={selected}
                        />
                    </div>
                </motion.div>
            )}

            {/* Dev Helper */}
            {selected && (
                <div className="absolute top-4 right-4 bg-[#FF4D00] text-white px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg z-20">
                    Capa / Hero
                </div>
            )}
        </div>
    )
}

const AwarenessSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props,
    }));

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">H1 · Título do Projeto</label>
                <input
                    className="w-full px-4 py-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-bold text-black"
                    type="text"
                    value={props.projectTitle || ''}
                    onChange={(e) => setProp((props: any) => (props.projectTitle = e.target.value))}
                    placeholder="Ex: Mansão dos Lagos"
                />
            </div>
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">H2 · Nome do Cliente</label>
                <input
                    className="w-full px-4 py-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all text-black"
                    type="text"
                    value={props.clientName || ''}
                    onChange={(e) => setProp((props: any) => (props.clientName = e.target.value))}
                    placeholder="Ex: Família Fonttes"
                />
            </div>

            <div className="pt-6 border-t border-black/5">
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Imagem de Fundo (Hero)</label>
                {/* Upload Button */}
                <div className="relative mb-3">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                    setProp((props: any) => (props.coverImage = reader.result as string));
                                };
                                reader.readAsDataURL(file);
                            }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex items-center justify-center gap-2 p-3 border border-dashed border-[#FF4D00]/40 rounded-xl bg-[#FF4D00]/5 text-[#FF4D00] hover:bg-[#FF4D00]/10 hover:border-[#FF4D00] transition-colors relative overflow-hidden group">
                        <Upload className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                        <span className="text-xs font-bold uppercase tracking-widest">Subir Imagem do PC</span>
                    </div>
                </div>

                <p className="text-[10px] font-bold text-black/30 uppercase mb-2 block tracking-widest text-center">ou cole um link (URL)</p>

                <input
                    className="w-full px-4 py-3 bg-black/5 border border-transparent rounded-xl text-xs focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-mono"
                    type="text"
                    value={props.coverImage || ''}
                    onChange={(e) => setProp((props: any) => (props.coverImage = e.target.value))}
                    placeholder="URL (https://...)"
                />

                <div className="mt-4 p-3 bg-black/5 rounded-xl flex items-center justify-between">
                    <label className="text-xs font-bold text-black/60 uppercase">Modo Capa Cheia (Sem Texto)</label>
                    <input
                        type="checkbox"
                        checked={props.isFullCover || false}
                        onChange={(e) => setProp((props: any) => props.isFullCover = e.target.checked)}
                        className="w-4 h-4 accent-[#FF4D00]"
                    />
                </div>
            </div>

            {/* Height Control added here */}
            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Altura da Capa</label>
                    <span className="text-[10px] font-mono text-black/30">{props.coverHeight}px</span>
                </div>
                <input
                    type="range"
                    min="300" max="1200" step="50"
                    value={props.coverHeight || 700}
                    onChange={(e) => setProp((props: any) => props.coverHeight = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00] mb-4"
                />
            </div>

            <div className="pt-6 border-t border-black/5 space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Mostrar Logo do Escritório</label>
                    <input
                        type="checkbox"
                        checked={props.showLogo || false}
                        onChange={(e) => setProp((props: any) => props.showLogo = e.target.checked)}
                        className="w-4 h-4 accent-[#FF4D00]"
                    />
                </div>

                {props.showLogo && (
                    <div className="space-y-3">
                        <input
                            className="w-full px-4 py-3 bg-black/5 border border-transparent rounded-xl text-xs focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-mono"
                            type="text"
                            value={props.logoUrl || ''}
                            onChange={(e) => setProp((props: any) => (props.logoUrl = e.target.value))}
                            placeholder="URL da sua logo..."
                        />
                        <div className="relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                            setProp((props: any) => (props.logoUrl = reader.result as string));
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="p-3 border border-dashed border-black/10 rounded-xl text-center text-[10px] font-bold text-black/30 uppercase tracking-widest hover:border-[#FF4D00]/30 hover:text-[#FF4D00] transition-colors">
                                Ou suba o arquivo da logo
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="pt-6 border-t border-black/5 space-y-4">
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Tamanho do Título</label>
                        <span className="text-[10px] font-mono text-black/30">{props.titleSize}px</span>
                    </div>
                    <input
                        type="range"
                        min="32" max="120" step="4"
                        value={props.titleSize || 80}
                        onChange={(e) => setProp((props: any) => props.titleSize = parseInt(e.target.value))}
                        className="w-full accent-[#FF4D00]"
                    />
                </div>
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Tam. Subtítulo</label>
                        <span className="text-[10px] font-mono text-black/30">{props.subtitleSize}px</span>
                    </div>
                    <input
                        type="range"
                        min="12" max="64" step="2"
                        value={props.subtitleSize || 24}
                        onChange={(e) => setProp((props: any) => props.subtitleSize = parseInt(e.target.value))}
                        className="w-full accent-[#FF4D00] mb-2"
                    />
                </div>
                <ColorPickerControl
                    label="Cor Global do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((props: any) => props.textColor = color)}
                />
            </div>
        </div>
    );
};

AwarenessNode.craft = {
    displayName: 'Capa do Projeto',
    props: {
        projectTitle: '',
        clientName: '',
        coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
        coverHeight: 700,
        titleSize: 80,
        subtitleSize: 24,
        textColor: '#ffffff',
        logoUrl: '',
        showLogo: false,
        isFullCover: false,
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: AwarenessSettings,
    },
}
