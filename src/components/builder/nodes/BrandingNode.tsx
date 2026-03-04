"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Palette, UploadCloud, Image as ImageIcon } from "lucide-react"
import { ColorPickerControl } from "../shared/ColorPickerControl"

export interface BrandingProps {
    logoUrl: string
    primaryColor: string
    secondaryColor: string
    companyName: string
    backgroundColor: string
}

export const BrandingNode = ({ logoUrl, primaryColor, secondaryColor, companyName, backgroundColor = "transparent" }: BrandingProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }))

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)) }}
            className={`w-full p-8 @md:p-12 transition-all flex flex-col items-center justify-center gap-6 relative group ${selected ? "ring-2 ring-[#FF4D00] ring-inset" : "hover:bg-black/[0.02]"
                }`}
            style={{ background: backgroundColor }}
        >
            {logoUrl ? (
                <img src={logoUrl} alt={companyName} className="h-16 @md:h-20 object-contain" />
            ) : null}

            {companyName && (
                <h3 className="text-xl @md:text-2xl font-bold tracking-tight text-center" style={{ color: primaryColor }}>{companyName}</h3>
            )}

            {/* Hint only visible on hover or select when empty */}
            {(!logoUrl && !companyName) && (
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-black/10 rounded-3xl opacity-50 group-hover:opacity-100 transition-opacity">
                    <ImageIcon className="w-8 h-8 mb-2 text-black/30" />
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 text-center">Cabeçalho de Identidade<br /><span className="text-[10px] font-medium lowercase">Adicione Logo ou Nome nas configurações</span></p>
                </div>
            )}

            {selected && (
                <div className="absolute top-4 right-4 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg z-10">
                    Cabeçalho
                </div>
            )}
        </div>
    )
}

const BrandingSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props,
    }))

    return (
        <div className="space-y-6">
            <div className="p-4 bg-black/5 rounded-xl border border-black/5 flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <UploadCloud className="w-5 h-5 text-black/40" />
                </div>
                <div>
                    <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest mb-1">URL da Logo</label>
                    <input
                        type="text"
                        value={props.logoUrl}
                        onChange={(e) => setProp((p: BrandingProps) => p.logoUrl = e.target.value)}
                        placeholder="https://sua-logo.com/logo.png"
                        className="w-full text-center bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Nome do Escritório</label>
                <input
                    type="text"
                    value={props.companyName}
                    onChange={(e) => setProp((p: BrandingProps) => p.companyName = e.target.value)}
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div className="pt-6 border-t border-black/5 space-y-6">
                <ColorPickerControl
                    label="Fundo do Cabeçalho"
                    value={props.backgroundColor || "transparent"}
                    onChange={(color) => setProp((p: BrandingProps) => p.backgroundColor = color)}
                />

                <ColorPickerControl
                    label="Cor do Nome (Primária)"
                    value={props.primaryColor}
                    onChange={(color) => setProp((p: BrandingProps) => p.primaryColor = color)}
                />

                <ColorPickerControl
                    label="Cor de Destaque (Secundária)"
                    value={props.secondaryColor}
                    onChange={(color) => setProp((p: BrandingProps) => p.secondaryColor = color)}
                />
            </div>

            <div className="p-4 bg-[#FF4D00]/5 rounded-xl border border-[#FF4D00]/10">
                <p className="text-[10px] font-bold text-[#FF4D00] uppercase tracking-widest mb-1.5">Nota de Estilo</p>
                <p className="text-xs text-black/60 leading-relaxed">
                    Estas cores serão utilizadas para colorir CTAs, links e elementos de destaque em toda a proposta para manter a sua identidade de marca.
                </p>
            </div>
        </div>
    )
}

BrandingNode.craft = {
    displayName: 'Cabeçalho / Identidade',
    props: {
        logoUrl: "",
        companyName: "",
        primaryColor: "#000000",
        secondaryColor: "#FF4D00",
        backgroundColor: "transparent",
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: BrandingSettings,
    },
}
