"use client"

import React, { useState } from "react"
import { useNode } from "@craftjs/core"
import { ImageIcon, Upload } from "lucide-react"

export interface ImageProps {
    url: string
    caption: string
    altText: string
}

export const ImageNode = ({ url, caption, altText }: ImageProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }))

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)) }}
            className={`w-full relative rounded-3xl overflow-hidden border-2 transition-all ${selected ? "border-[#FF4D00] shadow-[0_0_0_4px_rgba(255,77,0,0.1)]" : "border-transparent"
                } bg-black/5 min-h-[200px] flex flex-col items-center justify-center`}
        >
            {url ? (
                <>
                    <img
                        src={url}
                        alt={altText}
                        className="w-full h-auto object-cover max-h-[600px]"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const parent = e.currentTarget.parentElement;
                            if (parent) {
                                const errorDiv = document.createElement('div');
                                errorDiv.className = "p-8 text-center text-black/40 text-sm";
                                errorDiv.innerText = "Erro ao carregar a imagem. Verifique a URL.";
                                parent.appendChild(errorDiv);
                            }
                        }}
                    />
                    {caption && (
                        <div className="absolute bottom-0 inset-x-0 p-3 md:p-4 bg-gradient-to-t from-black/60 to-transparent">
                            <p className="text-white text-xs md:text-sm font-medium">{caption}</p>
                        </div>
                    )}
                </>
            ) : (
                <div className="flex flex-col items-center gap-3 p-8 md:p-12 text-black/30 text-center">
                    <ImageIcon className="w-10 h-10 md:w-12 md:h-12 opacity-50" />
                    <p className="text-xs md:text-sm font-medium">Selecione este bloco e adicione uma URL de imagem</p>
                </div>
            )}

            {selected && (
                <div className="absolute top-4 right-4 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg z-10">
                    Módulo de Imagem
                </div>
            )}
        </div>
    )
}

const ImageSettings = () => {
    const { actions: { setProp }, url, caption, altText } = useNode((node) => ({
        url: node.data.props.url,
        caption: node.data.props.caption,
        altText: node.data.props.altText,
    }))

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Selecione a Imagem</label>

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
                                    setProp((props: ImageProps) => props.url = reader.result as string);
                                };
                                reader.readAsDataURL(file);
                            }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex items-center justify-center gap-2 p-3 border border-dashed border-[#FF4D00]/40 rounded-xl bg-[#FF4D00]/5 text-[#FF4D00] hover:bg-[#FF4D00]/10 hover:border-[#FF4D00] transition-colors relative overflow-hidden group">
                        <Upload className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                        <span className="text-xs font-bold uppercase tracking-widest">Subir do PC</span>
                    </div>
                </div>

                <p className="text-[10px] font-bold text-black/30 uppercase mb-2 block tracking-widest text-center">ou cole um link abaixo</p>

                <input
                    type="text"
                    value={url}
                    onChange={(e) => setProp((props: ImageProps) => props.url = e.target.value)}
                    placeholder="https://exemplo.com/imagem.jpg"
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Legenda (Opcional)</label>
                <input
                    type="text"
                    value={caption}
                    onChange={(e) => setProp((props: ImageProps) => props.caption = e.target.value)}
                    placeholder="Ex: Fachada Sul - Estudo Preliminar"
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Texto Alternativo (Acessibilidade)</label>
                <input
                    type="text"
                    value={altText}
                    onChange={(e) => setProp((props: ImageProps) => props.altText = e.target.value)}
                    placeholder="Ex: Vista frontal da casa com jardim amplo"
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div className="p-4 bg-[#FF4D00]/5 rounded-xl border border-[#FF4D00]/10">
                <p className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-1.5">Dica de Design</p>
                <p className="text-xs text-black/60 leading-relaxed">
                    Utilize imagens de alta qualidade (preferencialmente WebP ou JPEG otimizado) para não deixar a proposta lenta.
                </p>
            </div>
        </div>
    )
}

ImageNode.craft = {
    displayName: "Imagem / Moodboard",
    props: {
        url: "",
        caption: "",
        altText: "Imagem do Projeto",
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: ImageSettings,
    },
}
