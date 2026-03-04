"use client"

import React from "react"
import { useNode, Node, useEditor } from "@craftjs/core"
import { MousePointerClick, ArrowLeft, LayoutTemplate } from "lucide-react"
import { motion } from "framer-motion"

export const Container = ({ children }: { children?: React.ReactNode }) => {
    const { connectors: { connect }, id } = useNode();
    const { childCount } = useEditor((state) => {
        const node = state.nodes[id]
        return { childCount: node?.data?.nodes?.length || 0 }
    })

    return (
        <div className="min-h-screen bg-transparent py-4 @md:py-8 @lg:py-20 px-0 sm:px-4 flex flex-col items-center w-full">
            <div
                ref={ref => { if (ref) connect(ref) }}
                className="@container w-full bg-white shadow-[0_40px_100px_rgba(0,0,0,0.04)] sm:rounded-[40px] overflow-hidden border border-black/[0.03] divide-y divide-black/[0.03] min-h-[500px] flex flex-col transition-all"
            >
                {childCount === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-1 flex flex-col items-center justify-center py-32 px-8 text-center select-none"
                    >
                        <div className="relative mb-8">
                            <div className="w-20 h-20 bg-black/[0.03] rounded-3xl flex items-center justify-center">
                                <MousePointerClick className="w-8 h-8 text-black/15" />
                            </div>
                            <motion.div
                                animate={{ x: [-4, 4, -4], rotate: [-2, 2, -2] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                                className="absolute -top-2 -right-3 w-8 h-8 bg-[#FF4D00]/10 rounded-xl flex items-center justify-center"
                            >
                                <LayoutTemplate className="w-4 h-4 text-[#FF4D00]" />
                            </motion.div>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-black/70 mb-3">
                            Sua proposta começa aqui
                        </h3>
                        <p className="text-sm text-black/40 max-w-sm leading-relaxed mb-6">
                            Arraste blocos do painel à esquerda para montar sua proposta, ou escolha um modelo pronto acima.
                        </p>

                        <div className="flex items-center gap-2 text-[10px] font-bold text-[#FF4D00]/60 uppercase tracking-[0.2em]">
                            <ArrowLeft className="w-3 h-3" />
                            Blocos de construção
                        </div>
                    </motion.div>
                ) : children}
            </div>
        </div>
    )
}

Container.craft = {
    displayName: 'Página (Container)',
    props: {},
    rules: {
        canMoveIn: (incomingNodes: Node[]) => {
            return true;
        },
    }
}
