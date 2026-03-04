"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, CreditCard, Palette, Shield, Clock, Plus, Trash2, User, Hash, Eye, EyeOff, ChevronDown } from "lucide-react"
import { PropostaData, EntregaCronograma } from "@/store/use-proposal-store"

interface StepPersonalizacaoProps {
    data: PropostaData
    updateData: (partial: Partial<PropostaData>) => void
}

const ESTILOS = [
    "Moderno / Contemporâneo",
    "Minimalista",
    "Industrial",
    "Clássico / Neoclássico",
    "Tropical / Biofílico",
    "Rústico / Fazenda",
    "Escandinavo",
    "Brutalista",
    "Art Déco",
    "Orgânico",
]

export default function StepPersonalizacao({ data, updateData }: StepPersonalizacaoProps) {
    const [showAddCronograma, setShowAddCronograma] = useState(false)
    const [newCronograma, setNewCronograma] = useState({ etapa: "", prazo: "", descricao: "" })

    const inputClass =
        "w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black placeholder:text-black/30 outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/10 transition-all tracking-tight"

    const addCronograma = () => {
        if (!newCronograma.etapa.trim()) return
        const item: EntregaCronograma = {
            id: Date.now().toString(),
            ...newCronograma,
        }
        updateData({ cronograma: [...data.cronograma, item] })
        setNewCronograma({ etapa: "", prazo: "", descricao: "" })
        setShowAddCronograma(false)
    }

    const removeCronograma = (id: string) => {
        updateData({ cronograma: data.cronograma.filter((c) => c.id !== id) })
    }

    return (
        <div className="space-y-8">
            {/* Estilo Arquitetônico */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Palette className="w-3.5 h-3.5 text-black/30" />
                    <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Estilo Arquitetônico
                    </label>
                </div>
                <div className="flex flex-wrap gap-2">
                    {ESTILOS.map((estilo) => (
                        <button
                            key={estilo}
                            onClick={() => updateData({ estiloArquitetonico: data.estiloArquitetonico === estilo ? "" : estilo })}
                            className={`px-3 py-2 rounded-lg text-xs font-bold tracking-tight transition-all ${data.estiloArquitetonico === estilo
                                ? "bg-black text-white"
                                : "bg-black/[0.03] text-black/40 hover:text-black/60 border border-black/[0.04]"
                                }`}
                        >
                            {estilo}
                        </button>
                    ))}
                </div>
            </div>

            {/* Validade & Pagamento */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-3.5 h-3.5 text-black/30" />
                        <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                            Validade da Proposta
                        </label>
                    </div>
                    <div className="flex items-center gap-3">
                        <input
                            type="number"
                            value={data.validadeProposta}
                            onChange={(e) => updateData({ validadeProposta: parseInt(e.target.value) || 15 })}
                            className="w-24 text-center bg-white border border-black/[0.08] rounded-xl px-3 py-3 text-sm font-bold text-black outline-none focus:border-[#FF4D00] transition-all"
                        />
                        <span className="text-sm text-black/40">dias</span>
                    </div>
                    <p className="text-xs text-black/30 mt-1.5">
                        Após esse prazo, o link exibirá aviso de proposta expirada.
                    </p>
                </div>

                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <CreditCard className="w-3.5 h-3.5 text-black/30" />
                        <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                            Condições de Pagamento
                        </label>
                    </div>
                    <div className="space-y-3">
                        <select
                            value={data.condicoesPagamento}
                            onChange={(e) => updateData({ condicoesPagamento: e.target.value })}
                            className={inputClass}
                        >
                            <option value="a_vista">À Vista (desconto)</option>
                            <option value="parcelado">Parcelado</option>
                            <option value="por_etapa">Por Etapa Entregue</option>
                            <option value="personalizado">Personalizado</option>
                        </select>
                        {(data.condicoesPagamento === "parcelado" || data.condicoesPagamento === "por_etapa") && (
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-black/40 mb-1">Parcelas</label>
                                    <input
                                        type="number"
                                        value={data.parcelas}
                                        onChange={(e) => updateData({ parcelas: parseInt(e.target.value) || 1 })}
                                        className="w-full text-center bg-white border border-black/[0.08] rounded-xl px-3 py-2.5 text-sm font-bold text-black outline-none focus:border-[#FF4D00] transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-black/40 mb-1">Entrada (%)</label>
                                    <input
                                        type="number"
                                        value={data.entradaPercentual}
                                        onChange={(e) => updateData({ entradaPercentual: parseInt(e.target.value) || 0 })}
                                        className="w-full text-center bg-white border border-black/[0.08] rounded-xl px-3 py-2.5 text-sm font-bold text-black outline-none focus:border-[#FF4D00] transition-all"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Cronograma */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-3.5 h-3.5 text-black/30" />
                    <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Cronograma de Entregas
                    </label>
                </div>
                <div className="space-y-2">
                    {data.cronograma.map((item, i) => (
                        <motion.div key={item.id} layout className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/[0.06]">
                            <div className="w-7 h-7 rounded-full bg-black/[0.04] flex items-center justify-center text-xs font-bold text-black/40 shrink-0">
                                {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-black tracking-tight truncate">{item.etapa}</p>
                                <p className="text-xs text-black/40 truncate">{item.descricao}</p>
                            </div>
                            <span className="text-xs font-bold text-[#FF4D00] bg-[#FF4D00]/[0.06] px-2 py-1 rounded shrink-0">
                                {item.prazo}
                            </span>
                            <button onClick={() => removeCronograma(item.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-black/15 hover:text-red-500 hover:bg-red-50 transition-all shrink-0">
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </motion.div>
                    ))}
                </div>
                {showAddCronograma ? (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 p-4 rounded-xl border border-dashed border-[#FF4D00]/30 bg-[#FF4D00]/[0.02]">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                            <input type="text" value={newCronograma.etapa} onChange={(e) => setNewCronograma({ ...newCronograma, etapa: e.target.value })} placeholder="Nome da etapa" className={inputClass} autoFocus />
                            <input type="text" value={newCronograma.prazo} onChange={(e) => setNewCronograma({ ...newCronograma, prazo: e.target.value })} placeholder="Prazo (ex: 15 dias)" className={inputClass} />
                            <input type="text" value={newCronograma.descricao} onChange={(e) => setNewCronograma({ ...newCronograma, descricao: e.target.value })} placeholder="Descrição breve" className={inputClass} />
                        </div>
                        <div className="flex justify-end gap-2 mt-3">
                            <button onClick={() => setShowAddCronograma(false)} className="px-4 py-2 rounded-lg text-xs font-bold text-black/40 hover:text-black transition-all">Cancelar</button>
                            <button onClick={addCronograma} className="px-4 py-2 rounded-lg bg-black text-white text-xs font-bold hover:bg-black/90 transition-all">Adicionar</button>
                        </div>
                    </motion.div>
                ) : (
                    <button onClick={() => setShowAddCronograma(true)} className="mt-2 w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-black/10 text-xs font-bold text-black/30 hover:text-[#FF4D00] hover:border-[#FF4D00]/20 transition-all">
                        <Plus className="w-3.5 h-3.5" />
                        Adicionar Etapa
                    </button>
                )}
            </div>

            {/* Garantias & Observações */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-3.5 h-3.5 text-black/30" />
                        <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                            Garantias & Normas
                        </label>
                    </div>
                    <textarea
                        value={data.garantias}
                        onChange={(e) => updateData({ garantias: e.target.value })}
                        placeholder="Normas técnicas, RRT, garantias de projeto..."
                        rows={4}
                        className={`${inputClass} resize-none leading-relaxed`}
                    />
                </div>
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                            Observações Técnicas
                        </label>
                    </div>
                    <textarea
                        value={data.observacoesTecnicas}
                        onChange={(e) => updateData({ observacoesTecnicas: e.target.value })}
                        placeholder="Informações adicionais, ressalvas, condições especiais..."
                        rows={4}
                        className={`${inputClass} resize-none leading-relaxed`}
                    />
                </div>
            </div>

            {/* Identidade do Arquiteto */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <User className="w-3.5 h-3.5 text-black/30" />
                    <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Identidade do Profissional
                    </label>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-black/40 mb-1.5">Nome / Escritório</label>
                        <input type="text" value={data.nomeArquiteto} onChange={(e) => updateData({ nomeArquiteto: e.target.value })} placeholder="Ex: Arq. Tiago Fernandes" className={inputClass} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-black/40 mb-1.5">Registro CAU</label>
                        <input type="text" value={data.registroCAU} onChange={(e) => updateData({ registroCAU: e.target.value })} placeholder="Ex: CAU A12345-6" className={inputClass} />
                    </div>
                </div>
            </div>

            {/* Cores & Branding */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Palette className="w-3.5 h-3.5 text-black/30" />
                    <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Cores da Proposta
                    </label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 rounded-xl border border-black/[0.06] bg-white">
                        <input type="color" value={data.corPrimaria} onChange={(e) => updateData({ corPrimaria: e.target.value })} className="w-10 h-10 rounded-lg border-0 cursor-pointer" />
                        <div>
                            <p className="text-xs font-bold text-black/60">Cor Primária</p>
                            <p className="text-[10px] font-mono text-black/30">{data.corPrimaria}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl border border-black/[0.06] bg-white">
                        <input type="color" value={data.corSecundaria} onChange={(e) => updateData({ corSecundaria: e.target.value })} className="w-10 h-10 rounded-lg border-0 cursor-pointer" />
                        <div>
                            <p className="text-xs font-bold text-black/60">Cor Secundária</p>
                            <p className="text-[10px] font-mono text-black/30">{data.corSecundaria}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Seções opcionais */}
            <div>
                <label className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-3 block">
                    Seções da Proposta
                </label>
                <div className="space-y-2">
                    {[
                        { key: "incluirTimeline" as const, label: "Timeline / Cronograma Visual", desc: "Exibir cronograma como timeline interativa" },
                        { key: "incluirPortfolio" as const, label: "Portfólio de Projetos Similares", desc: "Mostrar projetos anteriores do mesmo tipo" },
                        { key: "incluirDepoimentos" as const, label: "Depoimentos de Clientes", desc: "Incluir avaliações de clientes anteriores" },
                    ].map((toggle) => (
                        <button
                            key={toggle.key}
                            onClick={() => updateData({ [toggle.key]: !data[toggle.key] })}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${data[toggle.key]
                                ? "border-[#FF4D00]/20 bg-[#FF4D00]/[0.02]"
                                : "border-black/[0.06] bg-white"
                                }`}
                        >
                            <div className={`w-10 h-6 rounded-full flex items-center transition-all ${data[toggle.key] ? "bg-[#FF4D00] justify-end" : "bg-black/10 justify-start"
                                }`}>
                                <motion.div className="w-5 h-5 rounded-full bg-white shadow-sm mx-0.5" layout transition={{ type: "spring", stiffness: 500, damping: 30 }} />
                            </div>
                            <div className="flex-1">
                                <p className={`text-sm font-bold tracking-tight ${data[toggle.key] ? "text-black" : "text-black/50"}`}>{toggle.label}</p>
                                <p className="text-xs text-black/30">{toggle.desc}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
