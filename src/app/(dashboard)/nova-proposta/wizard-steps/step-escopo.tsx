"use client"

import { useState } from "react"
import { motion, useSpring, useTransform, MotionValue } from "framer-motion"
import { Plus, Trash2, Lock, Check } from "lucide-react"
import { PropostaData, ItemEscopo } from "@/store/use-proposal-store"

interface StepEscopoProps {
    data: PropostaData
    updateData: (partial: Partial<PropostaData>) => void
}

function AnimatedPrice({ value }: { value: number }) {
    return (
        <motion.span
            key={value}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
            R$ {value.toLocaleString("pt-BR")}
        </motion.span>
    )
}

export default function StepEscopo({ data, updateData }: StepEscopoProps) {
    const [showAdd, setShowAdd] = useState(false)
    const [newItem, setNewItem] = useState({ nome: "", descricao: "", preco: "" })

    const toggleItem = (id: string) => {
        const updated = data.itens.map((item) =>
            item.id === id && !item.obrigatorio
                ? { ...item, selecionado: !item.selecionado }
                : item
        )
        updateData({ itens: updated })
    }

    const updatePrice = (id: string, preco: number) => {
        const updated = data.itens.map((item) =>
            item.id === id ? { ...item, preco } : item
        )
        updateData({ itens: updated })
    }

    const removeItem = (id: string) => {
        const updated = data.itens.filter((item) => item.id !== id || item.obrigatorio)
        updateData({ itens: updated })
    }

    const addItem = () => {
        if (!newItem.nome.trim()) return
        const item: ItemEscopo = {
            id: Date.now().toString(),
            nome: newItem.nome,
            descricao: newItem.descricao,
            preco: parseFloat(newItem.preco) || 0,
            obrigatorio: false,
            selecionado: true,
        }
        updateData({ itens: [...data.itens, item] })
        setNewItem({ nome: "", descricao: "", preco: "" })
        setShowAdd(false)
    }

    const total = data.itens
        .filter((i) => i.selecionado)
        .reduce((sum, i) => sum + i.preco, 0)

    const obrigatorios = data.itens.filter((i) => i.obrigatorio)
    const opcionais = data.itens.filter((i) => !i.obrigatorio)

    const inputClass =
        "w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black placeholder:text-black/30 outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/10 transition-all tracking-tight"

    return (
        <div className="space-y-6">
            {/* Obrigatórios */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Lock className="w-3.5 h-3.5 text-black/30" />
                    <span className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Itens Obrigatórios
                    </span>
                </div>
                <div className="space-y-2">
                    {obrigatorios.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            className="flex items-center gap-4 p-4 rounded-xl bg-black/[0.02] border border-black/[0.04]"
                        >
                            <div className="w-6 h-6 rounded-md bg-black flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold tracking-tight text-black truncate">{item.nome}</p>
                                <p className="text-xs text-black/40 truncate">{item.descricao}</p>
                            </div>
                            <div className="shrink-0">
                                <input
                                    type="number"
                                    value={item.preco}
                                    onChange={(e) => updatePrice(item.id, parseFloat(e.target.value) || 0)}
                                    className="w-28 text-right bg-transparent border border-black/[0.06] rounded-lg px-3 py-2 text-sm font-bold text-black outline-none focus:border-[#FF4D00] transition-all"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Opcionais */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono">
                        Itens Opcionais
                    </span>
                </div>
                <div className="space-y-2">
                    {opcionais.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${item.selecionado
                                ? "bg-[#FF4D00]/[0.02] border-[#FF4D00]/20"
                                : "bg-white border-black/[0.06] hover:border-black/10"
                                }`}
                            onClick={() => toggleItem(item.id)}
                        >
                            <div
                                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${item.selecionado
                                    ? "bg-[#FF4D00] border-[#FF4D00]"
                                    : "border-black/10"
                                    }`}
                            >
                                {item.selecionado && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`text-sm font-bold tracking-tight truncate ${item.selecionado ? "text-black" : "text-black/50"}`}>
                                    {item.nome}
                                </p>
                                <p className="text-xs text-black/40 truncate">{item.descricao}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <input
                                    type="number"
                                    value={item.preco}
                                    onChange={(e) => {
                                        e.stopPropagation()
                                        updatePrice(item.id, parseFloat(e.target.value) || 0)
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-28 text-right bg-transparent border border-black/[0.06] rounded-lg px-3 py-2 text-sm font-bold text-black outline-none focus:border-[#FF4D00] transition-all"
                                />
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        removeItem(item.id)
                                    }}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-black/20 hover:text-red-500 hover:bg-red-50 transition-all"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Add item */}
                {showAdd ? (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 p-4 rounded-xl border border-dashed border-[#FF4D00]/30 bg-[#FF4D00]/[0.02]"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                            <input
                                type="text"
                                value={newItem.nome}
                                onChange={(e) => setNewItem({ ...newItem, nome: e.target.value })}
                                placeholder="Nome do serviço"
                                className={inputClass}
                                autoFocus
                            />
                            <input
                                type="text"
                                value={newItem.descricao}
                                onChange={(e) => setNewItem({ ...newItem, descricao: e.target.value })}
                                placeholder="Descrição breve"
                                className={inputClass}
                            />
                            <input
                                type="number"
                                value={newItem.preco}
                                onChange={(e) => setNewItem({ ...newItem, preco: e.target.value })}
                                placeholder="Preço (R$)"
                                className={inputClass}
                            />
                        </div>
                        <div className="flex justify-end gap-2 mt-3">
                            <button
                                onClick={() => setShowAdd(false)}
                                className="px-4 py-2 rounded-lg text-xs font-bold text-black/40 hover:text-black transition-all"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={addItem}
                                className="px-4 py-2 rounded-lg bg-black text-white text-xs font-bold hover:bg-black/90 transition-all"
                            >
                                Adicionar
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <button
                        onClick={() => setShowAdd(true)}
                        className="mt-3 w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-black/10 text-xs font-bold text-black/30 hover:text-[#FF4D00] hover:border-[#FF4D00]/20 transition-all"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Adicionar Item
                    </button>
                )}
            </div>

            {/* Total bar */}
            <motion.div
                layout
                className="sticky bottom-0 p-5 rounded-2xl bg-black text-white flex items-center justify-between shadow-2xl shadow-black/20"
            >
                <div>
                    <p className="text-xs font-mono tracking-widest text-white/40 uppercase">
                        Investimento Total
                    </p>
                    <p className="text-xs text-white/50 mt-0.5">
                        {data.itens.filter((i) => i.selecionado).length} itens selecionados
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold tracking-tight">
                        <AnimatedPrice value={total} />
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
