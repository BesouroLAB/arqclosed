"use client"

import React from "react"
import { useNode } from "@craftjs/core"

interface DividerProps {
    style: "line" | "space" | "dots"
    color: string
    thickness: number
    marginY: number
}

export const DividerNode = ({
    style = "line",
    color = "#000000",
    thickness = 1,
    marginY = 32,
}: DividerProps) => {
    const { connectors: { connect, drag } } = useNode();

    return (
        <div
            ref={ref => { if (ref) connect(drag(ref)) }}
            className="w-full cursor-move border-b border-transparent"
            style={{ paddingTop: `${marginY}px`, paddingBottom: `${marginY}px` }}
        >
            <div className="max-w-3xl mx-auto px-6">
                {style === "line" && (
                    <div
                        className="w-full rounded-full"
                        style={{ height: `${thickness}px`, backgroundColor: `${color}20` }}
                    />
                )}
                {style === "space" && (
                    <div style={{ height: `${thickness * 4}px` }} />
                )}
                {style === "dots" && (
                    <div className="flex items-center justify-center gap-3">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="rounded-full"
                                style={{
                                    width: `${thickness * 3 + 2}px`,
                                    height: `${thickness * 3 + 2}px`,
                                    backgroundColor: `${color}30`
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

const DividerSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as DividerProps,
    }));

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Estilo</label>
                <div className="flex gap-2">
                    {([
                        { id: "line", label: "Linha" },
                        { id: "space", label: "Espaço" },
                        { id: "dots", label: "Pontos" },
                    ] as const).map((s) => (
                        <button
                            key={s.id}
                            onClick={() => setProp((p) => p.style = s.id)}
                            className={`flex-1 p-2 rounded-lg text-xs font-bold uppercase transition-all ${props.style === s.id
                                    ? "bg-black text-white"
                                    : "bg-black/5 text-black/40 hover:bg-black/10"
                                }`}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Espessura</label>
                    <span className="text-[10px] font-mono text-black/30">{props.thickness}px</span>
                </div>
                <input
                    type="range"
                    min="1" max="6" step="1"
                    value={props.thickness || 1}
                    onChange={(e) => setProp((p) => p.thickness = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00]"
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Espaçamento Vertical</label>
                    <span className="text-[10px] font-mono text-black/30">{props.marginY}px</span>
                </div>
                <input
                    type="range"
                    min="8" max="80" step="4"
                    value={props.marginY || 32}
                    onChange={(e) => setProp((p) => p.marginY = parseInt(e.target.value))}
                    className="w-full accent-[#FF4D00]"
                />
            </div>

            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Cor</label>
                <input
                    type="color"
                    value={props.color || '#000000'}
                    onChange={(e) => setProp((p) => p.color = e.target.value)}
                    className="w-full h-10 rounded-xl cursor-pointer border border-black/10"
                />
            </div>
        </div>
    );
};

DividerNode.craft = {
    displayName: 'Separador',
    props: {
        style: 'line',
        color: '#000000',
        thickness: 1,
        marginY: 32,
    },
    related: {
        settings: DividerSettings,
    },
}
