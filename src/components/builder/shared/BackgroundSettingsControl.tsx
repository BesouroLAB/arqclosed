"use client"

import React from "react"
import { ColorPickerControl } from "./ColorPickerControl"
import { Image as ImageIcon, UploadCloud } from "lucide-react"

export interface BackgroundProps {
    bgType: "color" | "gradient" | "image"
    bgColor: string
    bgGradient: string
    bgImageUrl: string
    bgOverlayOpacity: number
}

interface BackgroundSettingsControlProps {
    props: BackgroundProps
    setProp: (cb: (props: any) => void) => void
}

export function BackgroundSettingsControl({ props, setProp }: BackgroundSettingsControlProps) {
    return (
        <div className="pt-6 border-t border-black/5 space-y-4">
            <h4 className="text-[10px] font-bold text-black/40 uppercase mb-4 block tracking-[0.2em]">Fundo da Seção</h4>

            <div className="flex bg-black/5 p-1 rounded-xl mb-4">
                <button
                    onClick={() => setProp((p) => p.bgType = "color")}
                    className={`flex-1 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${props.bgType === "color" ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black"}`}
                >
                    Sólida
                </button>
                <button
                    onClick={() => setProp((p) => p.bgType = "gradient")}
                    className={`flex-1 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${props.bgType === "gradient" ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black"}`}
                >
                    Gradiente
                </button>
                <button
                    onClick={() => setProp((p) => p.bgType = "image")}
                    className={`flex-1 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${props.bgType === "image" ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black"}`}
                >
                    Imagem
                </button>
            </div>

            {props.bgType === "color" && (
                <ColorPickerControl
                    label="Cor Sólida"
                    value={props.bgColor}
                    onChange={(color) => setProp((p) => p.bgColor = color)}
                />
            )}

            {props.bgType === "gradient" && (
                <ColorPickerControl
                    label="Gradiente de Fundo"
                    value={props.bgGradient}
                    onChange={(color) => setProp((p) => p.bgGradient = color)}
                />
            )}

            {props.bgType === "image" && (
                <div className="space-y-4">
                    <div className="p-4 bg-black/5 rounded-xl border border-black/5 flex flex-col items-center justify-center text-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <UploadCloud className="w-4 h-4 text-black/40" />
                        </div>
                        <div className="w-full">
                            <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest mb-1">URL da Imagem</label>
                            <input
                                type="text"
                                value={props.bgImageUrl || ""}
                                onChange={(e) => setProp((p) => p.bgImageUrl = e.target.value)}
                                placeholder="https://..."
                                className="w-full text-center bg-white border-transparent rounded-lg px-2 py-1.5 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest">Escurecer Imagem (Overlay)</label>
                            <span className="text-[10px] font-mono text-black/40">{props.bgOverlayOpacity}%</span>
                        </div>
                        <input
                            type="range"
                            min="0" max="100" step="5"
                            value={props.bgOverlayOpacity}
                            onChange={(e) => setProp((p) => p.bgOverlayOpacity = parseInt(e.target.value))}
                            className="w-full accent-[#FF4D00]"
                        />
                    </div>
                </div>
            )}
        </div>
    )
}
