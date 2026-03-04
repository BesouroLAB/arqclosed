"use client"

import { useState, useEffect } from "react"
import { motion, useSpring, useTransform } from "framer-motion"
import { Check, Plus, Shield, Info, ArrowRight } from "lucide-react"

interface ScopeItem {
    id: string
    nome: string
    descricao: string
    preco: number
    obrigatorio: boolean
    selecionado: boolean
}

const DEFAULT_SCOPES: ScopeItem[] = [
    {
        id: "base",
        nome: "Projeto de Bebê (Conceitual ao Técnico)",
        descricao: "Inclui Psicobriefing, Projeto 3D, Moodboards físicos enviados para sua casa e Caderno de Obra detalhado.",
        preco: 4500,
        obrigatorio: true,
        selecionado: true
    },
    {
        id: "suporte",
        nome: "Acompanhamento Técnico (4 Meses)",
        descricao: "Suporte via WhatsApp para o seu empreiteiro e acompanhamento de entregas.",
        preco: 1200,
        obrigatorio: false,
        selecionado: false
    },
    {
        id: "consultoria",
        nome: "Consultoria de Decor & Personal Shopper",
        descricao: "Indicação de enxoval, objetos afetivos e ida comigo em 2 lojas parceiras.",
        preco: 800,
        obrigatorio: false,
        selecionado: false
    }
]

export default function LiveProposalPreview({ aiData }: { aiData: any }) {
    const [scopeItems, setScopeItems] = useState<ScopeItem[]>(DEFAULT_SCOPES)

    const total = scopeItems.filter(i => i.selecionado).reduce((acc, curr) => acc + curr.preco, 0)
    const springValue = useSpring(0, { bounce: 0, duration: 800 })
    const displayValue = useTransform(springValue, (current) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(current)
    )

    useEffect(() => {
        springValue.set(total)
    }, [total, springValue])

    const toggleItem = (id: string) => {
        setScopeItems(prev => prev.map(item => {
            if (item.id === id && !item.obrigatorio) {
                return { ...item, selecionado: !item.selecionado }
            }
            return item
        }))
    }

    return (
        <div className="w-full flex flex-col lg:flex-row bg-white rounded-[2.5rem] overflow-hidden border border-[#E5E5E5] shadow-sm">

            {/* BUILDER SIDE */}
            <div className="flex-1 p-8 lg:p-12 lg:border-r border-[#E5E5E5]/50 bg-[#FAFAFA]">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-serif text-[#2C2926]">Monte seu Projeto</h3>
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[#E5E5E5] text-[10px] font-bold uppercase tracking-widest text-[#A69C92]">
                        <Info className="w-3.5 h-3.5" /> Controle Total
                    </div>
                </div>

                <div className="space-y-4">
                    {scopeItems.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => toggleItem(item.id)}
                            className={`group relative flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border transition-all duration-500
                                ${item.selecionado
                                    ? 'bg-white border-[#D4A373] shadow-[0_4px_20px_rgb(212,163,115,0.1)]'
                                    : 'bg-white border-[#E5E5E5] hover:border-[#D4A373]/40 cursor-pointer'}
                                ${item.obrigatorio ? 'cursor-default' : ''}
                            `}
                        >
                            <div className="flex gap-5">
                                <div className={`w-6 h-6 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 mt-1
                                    ${item.selecionado ? 'bg-[#D4A373] border-[#D4A373] scale-110' : 'bg-[#FAFAFA] border-[#E5E5E5] group-hover:border-[#D4A373]/50'}
                                `}>
                                    {item.selecionado && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                                </div>
                                <div className="pr-4">
                                    <h4 className={`text-base font-bold tracking-tight mb-2 transition-colors ${item.selecionado ? 'text-[#2C2926]' : 'text-[#8b7d71]'}`}>
                                        {item.nome}
                                    </h4>
                                    <p className="text-xs text-[#A69C92] leading-relaxed font-light">{item.descricao}</p>
                                </div>
                            </div>
                            <div className="mt-6 sm:mt-0 text-left sm:text-right shrink-0">
                                {item.obrigatorio ? (
                                    <span className="text-[10px] uppercase font-bold text-[#D4A373] tracking-widest bg-[#D4A373]/10 px-4 py-2 rounded-full">Base</span>
                                ) : (
                                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-colors
                                        ${item.selecionado ? 'bg-[#FDFBF7] border-[#D4A373]/20 text-[#2C2926]' : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#8b7d71]'}
                                    `}>
                                        {!item.selecionado && <Plus className="w-3 h-3 text-[#D4A373]" />}
                                        <span className="text-sm font-bold tracking-tight">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(item.preco)}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CHECKOUT SIDE */}
            <div className="w-full lg:w-[400px] bg-white p-8 lg:p-12 flex flex-col justify-between">
                <div>
                    <div className="w-12 h-12 bg-[#FDFBF7] rounded-2xl flex items-center justify-center border border-[#E5E5E5] mb-8 text-[#D4A373]">
                        <QuoteIcon />
                    </div>
                    <p className="text-sm text-[#5C534B] leading-relaxed font-serif italic max-w-xs">
                        "O investimento em excelência se paga com a tranquilidade da ausência de refações e desperdícios."
                    </p>
                </div>

                <div className="pt-12 mt-12 border-t border-[#E5E5E5]">
                    <p className="text-[10px] font-bold text-[#A69C92] uppercase tracking-[0.3em] mb-4">Total Aprovado</p>
                    <motion.div className="text-4xl md:text-5xl font-light tracking-tighter text-[#2C2926] mb-8 tabular-nums font-serif">
                        {displayValue}
                    </motion.div>

                    <button className="w-full bg-[#2C2926] text-white py-5 rounded-full font-bold uppercase tracking-[0.15em] text-[11px] hover:bg-[#D4A373] transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(212,163,115,0.3)] mb-8 flex items-center justify-center gap-3">
                        Aceitar Proposta <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-[#A69C92] font-bold uppercase tracking-widest">
                        <Shield className="w-3 h-3 text-[#D4A373]" /> Fechamento Digital Seguro
                    </div>
                </div>
            </div>

        </div>
    )
}

function QuoteIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.02 6.00003H4V12H7C7 14.21 5.21 16 3 16V18C6.31 18 9 15.31 9 12V6.00003H10.02ZM20.02 6.00003H14V12H17C17 14.21 15.21 16 13 16V18C16.31 18 19 15.31 19 12V6.00003H20.02Z" fill="currentColor" />
        </svg>
    )
}
