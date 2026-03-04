"use client"

import { motion } from "framer-motion"
import { AdminContainer, AdminHeader, StatusBadge } from "@/components/admin/shared"
import { Zap, Clock, DollarSign } from "lucide-react"

const MODELS = [
    { name: "Llama 3.1 405B", provider: "OpenRouter", status: "active" as const, costIn: 0.003, costOut: 0.003, speed: "~8s", tasks: ["memorial", "argumento"], default: false },
    { name: "Llama 3.1 70B", provider: "Bytez", status: "active" as const, costIn: 0.001, costOut: 0.001, speed: "~4s", tasks: ["memorial", "argumento", "diferenciais"], default: true },
    { name: "Llama 3.1 8B", provider: "Bytez", status: "active" as const, costIn: 0.0001, costOut: 0.0001, speed: "~1.5s", tasks: ["tags", "resumo"], default: false },
    { name: "DeepSeek V3", provider: "OpenRouter", status: "inactive" as const, costIn: 0.0005, costOut: 0.001, speed: "~3s", tasks: ["memorial"], default: false },
    { name: "Kimi K2", provider: "Kimi", status: "inactive" as const, costIn: 0.0, costOut: 0.0, speed: "~6s", tasks: [], default: false },
]

export default function ModelsPage() {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <AdminHeader system="sistema / model_registry.v1" title="Modelos de IA" />

            {/* Resumo */}
            <div className="grid grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">Modelos Ativos</span>
                    <p className="text-3xl font-bold text-white mt-2">{MODELS.filter(m => m.status === "active").length}</p>
                    <p className="text-xs font-mono text-white/30 mt-1 uppercase">de {MODELS.length} configurados</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <span className="text-xs font-bold tracking-widest text-[#FF4D00]/50 uppercase font-mono">Provedores</span>
                    <p className="text-3xl font-bold text-white mt-2">{new Set(MODELS.map(m => m.provider)).size}</p>
                    <p className="text-xs font-mono text-white/30 mt-1 uppercase">Bytez, OpenRouter, Kimi</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 bg-[#110D09] border border-[#FF4D00]/[0.08] rounded-2xl">
                    <span className="text-xs font-bold tracking-widest text-emerald-500 uppercase font-mono">Modelo Padrão</span>
                    <p className="text-xl font-bold text-white mt-2">{MODELS.find(m => m.default)?.name}</p>
                    <p className="text-xs font-mono text-white/30 mt-1 uppercase">{MODELS.find(m => m.default)?.provider}</p>
                </motion.div>
            </div>

            {/* Lista de Modelos */}
            <AdminContainer title="model_registry.list">
                <div className="space-y-1 -mx-5 -my-5">
                    {MODELS.map((model, i) => (
                        <motion.div
                            key={model.name}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className={`flex items-center justify-between px-5 py-5 border-b border-[#FF4D00]/[0.06] last:border-0 hover:bg-[#FF4D00]/[0.04] transition-colors ${model.status === "inactive" ? "opacity-50" : ""}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${model.default ? "bg-[#FF4D00] shadow-lg shadow-[#FF4D00]/20" : "bg-[#FF4D00]/[0.06]"}`}>
                                    <Zap className={`w-5 h-5 ${model.default ? "text-white" : "text-[#FF4D00]/40"}`} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-base font-bold text-white">{model.name}</span>
                                        {model.default && (
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FF4D00]/20 text-[#FF4D00] uppercase tracking-wider">padrão</span>
                                        )}
                                    </div>
                                    <span className="text-sm text-white/40 font-mono">{model.provider}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="text-right">
                                    <div className="flex items-center gap-2 justify-end">
                                        <DollarSign className="w-3.5 h-3.5 text-white/30" />
                                        <span className="text-sm font-mono text-white/50">
                                            ${model.costIn} / ${model.costOut}
                                        </span>
                                    </div>
                                    <span className="text-xs text-white/30 font-mono">por 1k tokens (in/out)</span>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-2 justify-end">
                                        <Clock className="w-3.5 h-3.5 text-white/30" />
                                        <span className="text-sm font-mono text-white/50">{model.speed}</span>
                                    </div>
                                    <span className="text-xs text-white/30 font-mono">latência</span>
                                </div>
                                <div className="flex gap-1.5 flex-wrap max-w-[160px]">
                                    {model.tasks.map(t => (
                                        <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FF4D00]/[0.06] text-white/50 uppercase tracking-wider">{t}</span>
                                    ))}
                                </div>
                                <StatusBadge status={model.status} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </AdminContainer>
        </div>
    )
}
