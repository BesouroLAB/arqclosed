"use client"

import React from "react"
import { useEditor } from "@craftjs/core"
import { Settings, Trash2, Info, MousePointerClick, Pencil } from "lucide-react"

export const SettingsPanel = () => {
    const { actions, selected, isEnabled } = useEditor((state) => {
        const [currentNodeId] = state.events.selected;
        let selectedNode;

        if (currentNodeId) {
            const node = state.nodes[currentNodeId];
            selectedNode = {
                id: currentNodeId,
                name: node.data.displayName || node.data.name,
                settings: node.related && node.related.settings,
                isDeletable: currentNodeId !== 'ROOT',
                props: node.data.props,
            };
        }

        return {
            selected: selectedNode,
            isEnabled: state.options.enabled,
        };
    });

    if (!isEnabled) return null;

    return (
        <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 font-mono flex items-center gap-2">
                    <Settings className="w-3 h-3" />
                    CONFIGURAÇÕES
                </h3>
                {selected && selected.isDeletable && (
                    <button
                        onClick={() => actions.delete(selected.id)}
                        className="text-red-500/50 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg"
                        title="Excluir bloco"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
            </div>

            {selected ? (
                <div className="space-y-6 flex-1 overflow-y-auto">
                    {/* Block identifier */}
                    <div className="p-4 bg-gradient-to-br from-black/[0.04] to-transparent rounded-2xl border border-black/[0.04]">
                        <p className="text-[9px] font-mono text-black/30 uppercase tracking-widest mb-1">EDITANDO:</p>
                        <p className="text-sm font-bold text-black tracking-tight">{selected.name}</p>
                    </div>

                    {/* Inline edit hint */}
                    <div className="flex items-center gap-2 p-3 bg-[#FF4D00]/5 rounded-xl border border-[#FF4D00]/10">
                        <Pencil className="w-3 h-3 text-[#FF4D00] shrink-0" />
                        <p className="text-[10px] text-[#FF4D00]/80 font-medium">
                            Dica: dê dois cliques nos textos do bloco para editar diretamente no canvas.
                        </p>
                    </div>

                    {/* Dynamic Settings per Node Type */}
                    {selected.settings && React.createElement(selected.settings)}

                    {!selected.settings && (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mb-4">
                                <Info className="w-6 h-6 text-black/20" />
                            </div>
                            <p className="text-sm text-black/40 italic">
                                Este bloco não possui configurações avançadas.
                            </p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <div className="w-16 h-16 bg-black/[0.02] rounded-full flex items-center justify-center mb-6">
                        <MousePointerClick className="w-8 h-8 text-black/10" />
                    </div>
                    <p className="text-lg font-medium text-black/60 tracking-tight mb-2">Selecione um bloco</p>
                    <p className="text-sm text-black/30 leading-relaxed">
                        Clique em qualquer bloco no editor para configurá-lo aqui, ou dê dois cliques para editar textos inline.
                    </p>
                </div>
            )}
        </div>
    )
}

