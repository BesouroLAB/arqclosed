"use client"

import React, { useRef, useCallback } from 'react';
import { useNode, useEditor } from '@craftjs/core';
import { ArrowUp, ArrowDown, Trash2, GripVertical, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const RenderNode = ({ render }: { render: React.ReactNode }) => {
    const { id, connectors: { drag } } = useNode();
    const { actions, query, isActive, displayName } = useEditor((state) => ({
        isActive: state.events.selected.has(id),
        displayName: state.nodes[id]?.data?.displayName || state.nodes[id]?.data?.name || 'Bloco',
    }));

    const isDeletable = query.node(id).isDeletable() && id !== 'ROOT';

    const currentRef = useRef<HTMLDivElement>(null);

    const moveNode = useCallback((direction: 'up' | 'down') => {
        const node = query.node(id).get();
        const parentId = node.data.parent;
        if (!parentId) return;

        const parentNode = query.node(parentId).get();
        const children = parentNode.data.nodes;
        const index = children.indexOf(id);

        if (direction === 'up' && index > 0) {
            actions.move(id, parentId, index - 1);
        } else if (direction === 'down' && index < children.length - 1) {
            actions.move(id, parentId, index + 2);
        }
    }, [id, query, actions]);

    const duplicateNode = useCallback(() => {
        const node = query.node(id).get();
        const parentId = node.data.parent;
        if (!parentId) return;

        const parentNode = query.node(parentId).get();
        const children = parentNode.data.nodes;
        const index = children.indexOf(id);

        const nodeTree = query.node(id).toNodeTree();
        actions.addNodeTree(nodeTree, parentId, index + 1);
    }, [id, query, actions]);

    if (id === 'ROOT') return <>{render}</>;

    return (
        <div className="relative group/render-node" ref={currentRef}>
            {/* The actual component */}
            {render}

            {/* Hover indicator for unselected blocks */}
            {!isActive && (
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover/render-node:opacity-100 transition-opacity duration-200 z-30">
                    <div className="absolute inset-0 ring-1 ring-[#FF4D00]/20 ring-inset rounded-lg" />
                    <div className="absolute top-2 left-2 bg-black/70 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide backdrop-blur-sm">
                        {displayName}
                    </div>
                </div>
            )}

            {/* Selection Overlay & Controls */}
            <AnimatePresence>
                {isActive && (
                    <>
                        {/* Block name label */}
                        <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="absolute -top-3 left-4 z-50 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg shadow-[#FF4D00]/20"
                        >
                            {displayName}
                        </motion.div>

                        {/* Right-side floating toolbar */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, x: 5 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95, x: 5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 p-1.5 bg-white rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-black/[0.06] z-50"
                        >
                            {/* Drag Handle */}
                            <div
                                ref={(ref) => { if (ref) drag(ref) }}
                                className="p-2 text-black/20 hover:text-black/60 cursor-grab active:cursor-grabbing hover:bg-black/5 rounded-xl transition-colors"
                                title="Arrastar Bloco"
                            >
                                <GripVertical className="w-4 h-4" />
                            </div>

                            <div className="w-5 h-[1px] bg-black/5" />

                            {/* Move Up */}
                            <button
                                onClick={(e) => { e.stopPropagation(); moveNode('up'); }}
                                className="p-2 text-black/40 hover:text-[#FF4D00] hover:bg-[#FF4D00]/10 rounded-xl transition-colors"
                                title="Mover para Cima"
                            >
                                <ArrowUp className="w-3.5 h-3.5" />
                            </button>

                            {/* Move Down */}
                            <button
                                onClick={(e) => { e.stopPropagation(); moveNode('down'); }}
                                className="p-2 text-black/40 hover:text-[#FF4D00] hover:bg-[#FF4D00]/10 rounded-xl transition-colors"
                                title="Mover para Baixo"
                            >
                                <ArrowDown className="w-3.5 h-3.5" />
                            </button>

                            {/* Duplicate */}
                            <button
                                onClick={(e) => { e.stopPropagation(); duplicateNode(); }}
                                className="p-2 text-black/40 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-xl transition-colors"
                                title="Duplicar Bloco"
                            >
                                <Copy className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete */}
                            {isDeletable && (
                                <>
                                    <div className="w-5 h-[1px] bg-black/5" />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); actions.delete(id); }}
                                        className="p-2 text-red-500/50 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                        title="Excluir Bloco"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Selection Ring */}
            {isActive && (
                <div className="absolute inset-0 pointer-events-none ring-2 ring-[#FF4D00]/50 ring-offset-4 ring-offset-[#F9F9F9] rounded-3xl z-40 transition-all" />
            )}
        </div>
    );
};

