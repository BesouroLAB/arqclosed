import React from "react";

export interface PaddingProps {
    paddingType: "sm" | "md" | "lg" | "xl"
}

export const PADDING_CLASSES = {
    sm: "p-4 @md:p-8",    // 16px mobile, 32px desktop
    md: "p-8 @md:p-16",   // 32px mobile, 64px desktop
    lg: "p-12 @md:p-24",  // 48px mobile, 96px desktop
    xl: "p-16 @md:p-32"   // 64px mobile, 128px desktop
}

interface PaddingSettingsControlProps {
    props: PaddingProps
    setProp: (cb: (props: any) => void) => void
}

export function PaddingSettingsControl({ props, setProp }: PaddingSettingsControlProps) {
    return (
        <div className="pt-6 border-t border-black/5 space-y-4">
            <h4 className="text-[10px] font-bold text-black/40 uppercase mb-4 block tracking-[0.2em]">Espaçamento Interno</h4>
            <div className="flex gap-2 bg-black/5 p-1 rounded-xl">
                {['sm', 'md', 'lg', 'xl'].map((size) => (
                    <button
                        key={size}
                        onClick={() => setProp((p: any) => p.paddingType = size)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase ${props.paddingType === size || (!props.paddingType && size === 'md')
                            ? 'bg-[#FF4D00] text-white shadow-md'
                            : 'text-black/40 hover:text-black hover:bg-white/50'
                            }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
            <p className="text-[9px] text-black/30 font-mono text-center mt-2">Valores baseados no Grid de 8px</p>
        </div>
    )
}
