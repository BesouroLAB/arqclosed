"use client"

import React from "react"
import ColorPicker from "react-best-gradient-color-picker"

interface ColorPickerControlProps {
    label: string
    value: string
    onChange: (color: string) => void
}

export function ColorPickerControl({ label, value, onChange }: ColorPickerControlProps) {
    return (
        <div>
            <label className="block text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2">{label}</label>
            <div className="flex flex-col gap-2">
                <ColorPicker
                    value={value}
                    onChange={onChange}
                    hideOpacity
                    hideControls
                    hidePresets
                    width={240}
                    height={160}
                />
                <div className="flex items-center gap-3 bg-black/5 p-2 rounded-xl border border-transparent focus-within:bg-white focus-within:border-[#FF4D00] transition-colors">
                    <div className="w-8 h-8 rounded border border-black/10 shrink-0" style={{ background: value }} />
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-full bg-transparent text-xs font-mono outline-none"
                    />
                </div>
            </div>
        </div>
    )
}
