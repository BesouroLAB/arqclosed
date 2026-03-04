"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AdminContainer, AdminHeader, StatusBadge } from "@/components/admin/shared"
import { Key, Save, Eye, EyeOff, ToggleLeft, ToggleRight, AlertTriangle } from "lucide-react"

const API_KEYS = [
    { name: "BYTEZ_API_KEY", value: "your_bytez_key_here", status: "warning" as const, masked: true },
    { name: "OPENROUTER_API_KEY", value: "sk-or-v1-6f42...50fb0", status: "active" as const, masked: true },
    { name: "KIMI_API_KEY", value: "sk-FAqE...cNCn", status: "active" as const, masked: true },
    { name: "PUTER_API_KEY", value: "eyJh...w7cs", status: "active" as const, masked: true },
    { name: "SUPABASE_URL", value: "https://gebz...zde.supabase.co", status: "active" as const, masked: true },
    { name: "SUPABASE_ANON_KEY", value: "eyJh...CS1k", status: "active" as const, masked: true },
]

const PROVIDERS = [
    { name: "Bytez", enabled: true, priority: 1 },
    { name: "OpenRouter", enabled: true, priority: 2 },
    { name: "Kimi", enabled: false, priority: 3 },
    { name: "Puter", enabled: false, priority: 4 },
]

const CREDIT_LIMITS = [
    { plan: "Solo", credits: 50, price: "R$ 47" },
    { plan: "Studio", credits: 500, price: "R$ 197" },
    { plan: "Elite", credits: 2000, price: "R$ 497" },
]

const TASK_MODELS = [
    { task: "Memorial Descritivo", model: "llama-3.1-70b" },
    { task: "Argumento de Venda", model: "llama-3.1-70b" },
    { task: "Diferenciais", model: "llama-3.1-70b" },
    { task: "Tags / Resumo", model: "llama-3.1-8b" },
]

export default function SettingsPage() {
    const [showKeys, setShowKeys] = useState<Record<string, boolean>>({})

    const toggleKey = (name: string) => {
        setShowKeys(prev => ({ ...prev, [name]: !prev[name] }))
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <AdminHeader system="sistema / config_manager.v1" title="Configurações" />
                <button className="px-5 py-2.5 bg-[#FF4D00] text-white rounded-xl text-sm font-bold tracking-widest uppercase hover:bg-[#E64400] transition-all flex items-center gap-2 shadow-lg shadow-[#FF4D00]/20">
                    <Save className="w-4 h-4" />
                    Salvar Tudo
                </button>
            </div>

            {/* Chaves de API */}
            <AdminContainer title="api_keys.vault">
                <div className="space-y-1 -mx-5 -my-5">
                    {API_KEYS.map((key, i) => (
                        <motion.div
                            key={key.name}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.04 }}
                            className="flex items-center justify-between px-5 py-4 border-b border-[#FF4D00]/[0.06] last:border-0 hover:bg-[#FF4D00]/[0.04] transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <Key className="w-4 h-4 text-white/30" />
                                <div>
                                    <span className="text-base font-mono font-bold text-white/80">{key.name}</span>
                                    <p className="text-sm font-mono text-white/40 mt-0.5">
                                        {showKeys[key.name] ? key.value : "•".repeat(24)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <StatusBadge status={key.status} />
                                <button
                                    onClick={() => toggleKey(key.name)}
                                    className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors"
                                >
                                    {showKeys[key.name] ? <EyeOff className="w-4 h-4 text-white/50" /> : <Eye className="w-4 h-4 text-white/50" />}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </AdminContainer>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Provedores de IA */}
                <AdminContainer title="providers.toggle">
                    <div className="space-y-4">
                        {PROVIDERS.map((provider) => (
                            <div key={provider.name} className="flex items-center justify-between py-3">
                                <div className="flex items-center gap-3">
                                    <span className="text-base font-bold text-white">{provider.name}</span>
                                    <span className="text-xs font-mono text-white/30 bg-[#FF4D00]/[0.06] px-2 py-0.5 rounded">
                                        prioridade {provider.priority}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {provider.enabled ? (
                                        <ToggleRight className="w-8 h-8 text-emerald-500 cursor-pointer" />
                                    ) : (
                                        <ToggleLeft className="w-8 h-8 text-white/20 cursor-pointer" />
                                    )}
                                    <span className={`text-sm font-bold ${provider.enabled ? "text-emerald-500" : "text-white/30"}`}>
                                        {provider.enabled ? "Ativo" : "Inativo"}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </AdminContainer>

                {/* Créditos por Plano */}
                <AdminContainer title="creditos_por_plano.config">
                    <div className="space-y-4">
                        {CREDIT_LIMITS.map((plan) => (
                            <div key={plan.plan} className="flex items-center justify-between py-3">
                                <div className="flex items-center gap-3">
                                    <span className="text-base font-bold text-white">{plan.plan}</span>
                                    <span className="text-xs font-mono text-white/30">{plan.price}/mês</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        defaultValue={plan.credits}
                                        className="w-24 bg-[#FF4D00]/[0.04] border border-[#FF4D00]/[0.08] rounded-lg px-3 py-2 text-sm font-mono text-white text-right outline-none focus:border-[#FF4D00]/50 transition-colors"
                                    />
                                    <span className="text-sm text-white/40 font-mono">créditos</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </AdminContainer>
            </div>

            {/* Modelo Padrão por Tarefa */}
            <AdminContainer title="modelo_padrao_por_tarefa.config">
                <div className="space-y-1 -mx-5 -my-5">
                    {TASK_MODELS.map((tm, i) => (
                        <div key={tm.task} className="flex items-center justify-between px-5 py-4 border-b border-[#FF4D00]/[0.06] last:border-0 hover:bg-[#FF4D00]/[0.04] transition-colors">
                            <span className="text-base font-bold text-white">{tm.task}</span>
                            <select
                                defaultValue={tm.model}
                                className="bg-[#FF4D00]/[0.04] border border-[#FF4D00]/[0.08] rounded-lg px-3 py-2 text-sm font-mono text-white outline-none cursor-pointer focus:border-[#FF4D00]/50 transition-colors"
                            >
                                <option value="llama-3.1-8b">llama-3.1-8b (Rápido)</option>
                                <option value="llama-3.1-70b">llama-3.1-70b (Balanceado)</option>
                                <option value="llama-3.1-405b">llama-3.1-405b (Premium)</option>
                            </select>
                        </div>
                    ))}
                </div>
            </AdminContainer>

            {/* Aviso */}
            <div className="p-5 rounded-2xl border border-[#FF4D00]/20 bg-[#FF4D00]/5 flex items-start gap-4">
                <AlertTriangle className="w-5 h-5 text-[#FF4D00] shrink-0 mt-0.5" />
                <div>
                    <p className="text-base font-bold text-white mb-1">Alterações em Tempo Real</p>
                    <p className="text-sm text-white/50 leading-relaxed">
                        Mudanças nas chaves API e modelos padrão serão refletidas imediatamente nas próximas requisições.
                        Certifique-se de testar em ambiente de desenvolvimento antes de alterar valores em produção.
                    </p>
                </div>
            </div>
        </div>
    )
}
