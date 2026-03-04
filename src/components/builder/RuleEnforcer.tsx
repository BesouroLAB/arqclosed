"use client"

import React, { useEffect, useRef, useState } from "react"
import { useEditor } from "@craftjs/core"
import { motion, AnimatePresence } from "framer-motion"
import { AlertTriangle, Lightbulb, ChevronRight, X } from "lucide-react"

const NEUROMARKETING_RULES: Record<string, { mustBeAfter: string[], message: string, tip: string, friendlyNodeName: string, friendlyRequiredName: string }> = {
    "InvestmentNode": {
        mustBeAfter: ["AwarenessNode", "ScopeNode", "MethodologyNode"],
        friendlyNodeName: "Investimento",
        friendlyRequiredName: "Capa do Projeto",
        message: "O preço sem ancoragem de valor (uma Capa, Escopo ou Metodologia antes) gera objeção imediata no cérebro do cliente.",
        tip: "Volte no 'Passo 1' e arraste uma [Capa do Projeto] antes de tentar vender. Construa valor primeiro!"
    },
    // We can add more rules like "ClosingNode must be at the very end"
}

export const RuleEnforcer = () => {
    const { query, actions, enabled } = useEditor((state) => ({
        enabled: state.options.enabled
    }))

    const [ruleViolation, setRuleViolation] = useState<{ nodeName: string, message: string, tip: string, friendlyNodeName: string, friendlyRequiredName: string } | null>(null)
    const previousNodesRef = useRef<Record<string, any>>({})
    const isUndoing = useRef(false)

    useEffect(() => {
        if (!enabled) return

        const checkRules = setInterval(() => {
            if (isUndoing.current) return

            const nodes = query.getNodes()
            const rootNode = nodes["ROOT"]

            if (!rootNode || !rootNode.data || !rootNode.data.nodes) {
                previousNodesRef.current = nodes
                return
            }

            // Extract the current order of nodes by resolvedName
            const currentOrder = rootNode.data.nodes.map((id: string) => {
                const node = nodes[id]
                return (node?.data?.type as any)?.resolvedName || (node?.data?.type as any)?.name || "Unknown"
            })

            // Run validations
            let violatedRule = null

            for (let i = 0; i < currentOrder.length; i++) {
                const nodeName = currentOrder[i] as string
                const rule = NEUROMARKETING_RULES[nodeName]

                if (rule) {
                    // Check if it's placed BEFORE any of its 'mustBeAfter' requirements
                    const nodesAfter = currentOrder.slice(i + 1)

                    const brokenDependency = rule.mustBeAfter.find(reqNode => nodesAfter.includes(reqNode))

                    if (brokenDependency) {
                        violatedRule = {
                            nodeName,
                            message: rule.message,
                            tip: rule.tip,
                            friendlyNodeName: rule.friendlyNodeName,
                            friendlyRequiredName: rule.friendlyRequiredName
                        }
                        break;
                    }

                    // Alternative strict rule: The node cannot be the very first if it has dependencies
                    if (i === 0 && rule.mustBeAfter.length > 0) {
                        if (currentOrder.length > 1) {
                            violatedRule = {
                                nodeName,
                                message: rule.message,
                                tip: rule.tip,
                                friendlyNodeName: rule.friendlyNodeName,
                                friendlyRequiredName: rule.friendlyRequiredName
                            }
                            break;
                        }
                    }
                }
            }

            if (violatedRule) {
                // Rule broken! Revert immediately
                isUndoing.current = true
                actions.history.undo()
                setRuleViolation(violatedRule)

                // Allow observation again after a short delay
                setTimeout(() => {
                    isUndoing.current = false
                }, 500)
            }

            previousNodesRef.current = nodes

        }, 1000) // check every 1 second (or we can bind to an editor event if possible)

        return () => clearInterval(checkRules)
    }, [query, actions, enabled])

    return (
        <AnimatePresence>
            {ruleViolation && (
                <div className="fixed inset-0 z-[99999] flex items-center justify-center px-4" style={{ fontFamily: 'var(--font-sans)' }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setRuleViolation(null)}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-black/[0.04] overflow-hidden"
                    >
                        {/* Header Stripe */}
                        <div className="h-2 bg-[#FF4D00] w-full" />

                        <div className="p-6 md:p-8">
                            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                                <AlertTriangle className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-black tracking-tight text-black mb-2">
                                Quebra de Regra: Neuromarketing
                            </h3>

                            <p className="text-sm text-black/60 leading-relaxed mb-6 font-medium">
                                Você tentou adicionar o módulo <strong className="text-black">{ruleViolation.friendlyNodeName}</strong> sem antes adicionar uma {ruleViolation.friendlyRequiredName}. {ruleViolation.message}
                            </p>

                            <div className="bg-[#FF4D00]/5 border border-[#FF4D00]/10 rounded-2xl p-5 mb-8">
                                <div className="flex gap-3">
                                    <Lightbulb className="w-5 h-5 shrink-0 text-[#FF4D00]" />
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-[#FF4D00] mb-1">
                                            Dica Estratégica
                                        </p>
                                        <p className="text-sm font-medium text-black/70">
                                            {ruleViolation.tip}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setRuleViolation(null)}
                                className="w-full flex items-center justify-center gap-2 bg-black text-white hover:bg-[#FF4D00] py-4 rounded-xl text-sm font-bold tracking-tight transition-colors"
                            >
                                Entendi, vou corrigir
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
