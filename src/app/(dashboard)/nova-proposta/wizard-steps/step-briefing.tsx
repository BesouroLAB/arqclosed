"use client"

import { motion } from "framer-motion"
import { MapPin, User, Home, Building2, Wrench, MessageSquare, Paintbrush, Map } from "lucide-react"
import { PropostaData, ItemEscopo, EntregaCronograma } from "@/store/use-proposal-store"

interface StepBriefingProps {
    data: PropostaData
    updateData: (partial: Partial<PropostaData>) => void
    templates: Record<string, { label: string; desc: string; itens: ItemEscopo[]; cronograma: EntregaCronograma[] }>
    selectTemplate: (key: string) => void
}

const TIPOS = [
    { key: "residencial", label: "Residencial", icon: Home, desc: "Casas e apartamentos" },
    { key: "comercial", label: "Comercial", icon: Building2, desc: "Escritórios e lojas" },
    { key: "reforma", label: "Reforma", icon: Wrench, desc: "Reformas e retrofits" },
    { key: "interiores", label: "Interiores", icon: Paintbrush, desc: "Design de ambientes" },
    { key: "consultoria", label: "Consultoria", icon: MessageSquare, desc: "Orientação técnica" },
    { key: "urbanismo", label: "Urbanismo", icon: Map, desc: "Projetos urbanos" },
] as const

export default function StepBriefing({ data, updateData, templates, selectTemplate }: StepBriefingProps) {
    const inputClass =
        "w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3.5 text-sm font-medium text-black placeholder:text-black/30 outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/10 transition-all tracking-tight"

    return (
        <div className="space-y-8">
            {/* Template selector */}
            <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-3">
                    Template Base
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {Object.entries(templates).map(([key, t]) => (
                        <button
                            key={key}
                            onClick={() => selectTemplate(key)}
                            className={`p-4 rounded-xl border-2 text-left transition-all ${data.template === key
                                ? "border-[#FF4D00] bg-[#FF4D00]/[0.03] shadow-sm"
                                : "border-black/[0.06] hover:border-black/10 bg-white"
                                }`}
                        >
                            <p className={`text-sm font-bold tracking-tight ${data.template === key ? "text-[#FF4D00]" : "text-black"}`}>
                                {t.label}
                            </p>
                            <p className="text-[11px] text-black/40 mt-0.5">{t.desc}</p>
                            <p className="text-xs text-black/30 mt-1 font-mono">
                                {t.itens.length} itens · {t.itens.filter((i) => i.obrigatorio).length} obrigatórios
                            </p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Project type */}
            <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-3">
                    Tipo do Projeto
                </label>
                <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
                    {TIPOS.map((t) => (
                        <button
                            key={t.key}
                            onClick={() => updateData({ tipo: t.key as PropostaData["tipo"] })}
                            className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${data.tipo === t.key
                                ? "border-black bg-black text-white"
                                : "border-black/[0.06] hover:border-black/10 bg-white text-black"
                                }`}
                        >
                            <t.icon className={`w-4 h-4 ${data.tipo === t.key ? "text-white" : "text-black/40"}`} />
                            <span className="text-[11px] font-bold tracking-tight">{t.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Project info */}
            <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-3">
                    Dados do Projeto
                </label>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Nome do Projeto *</label>
                        <input type="text" value={data.nome} onChange={(e) => updateData({ nome: e.target.value })} placeholder="Ex: Residência Vila Madalena" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Localização</label>
                        <input type="text" value={data.localizacao} onChange={(e) => updateData({ localizacao: e.target.value })} placeholder="Ex: São Paulo, SP" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Metragem (m²)</label>
                        <input type="text" value={data.metragem} onChange={(e) => updateData({ metragem: e.target.value })} placeholder="Ex: 180" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Prazo Estimado</label>
                        <input type="text" value={data.prazo} onChange={(e) => updateData({ prazo: e.target.value })} placeholder="Ex: 4 meses" className={inputClass} />
                    </div>
                    <div className="lg:col-span-2">
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Descrição Breve do Projeto</label>
                        <textarea value={data.descricaoBreve} onChange={(e) => updateData({ descricaoBreve: e.target.value })} placeholder="Resuma o projeto em 2-3 frases para contextualizar a proposta..." rows={3} className={`${inputClass} resize-none`} />
                    </div>
                </div>
            </div>

            {/* Client info */}
            <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-3">
                    Dados do Cliente
                </label>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Nome do Cliente *</label>
                        <input type="text" value={data.cliente} onChange={(e) => updateData({ cliente: e.target.value })} placeholder="Ex: Daniel Moreira" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Email</label>
                        <input type="email" value={data.emailCliente} onChange={(e) => updateData({ emailCliente: e.target.value })} placeholder="Ex: daniel@email.com" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/50 mb-1.5">Telefone / WhatsApp</label>
                        <input type="tel" value={data.telefoneCliente} onChange={(e) => updateData({ telefoneCliente: e.target.value })} placeholder="Ex: (11) 98765-4321" className={inputClass} />
                    </div>
                </div>
            </div>
        </div>
    )
}
