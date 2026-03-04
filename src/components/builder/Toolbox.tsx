"use client"

import React from "react"
import { useEditor, Element } from "@craftjs/core"
import {
    Type,
    Image as ImageIcon,
    Square,
    Layout,
    ListChecks,
    DollarSign,
    ShieldCheck,
    Send,
    UserCheck,
    PlayCircle,
    Clock,
    Share2,
    Palette as PaletteIcon,
    GripVertical,
    Sparkles,
    FileText,
    MessageSquareQuote,
    Minus,
    AlignLeft
} from "lucide-react"
import { AwarenessNode } from "./nodes/AwarenessNode"
import { AuthorityNode } from "./nodes/AuthorityNode"
import { ScopeNode } from "./nodes/ScopeNode"
import { InvestmentNode } from "./nodes/InvestmentNode"
import { GuaranteeNode } from "./nodes/GuaranteeNode"
import { ClosingNode } from "./nodes/ClosingNode"
import { ImageNode } from "./nodes/ImageNode"
import { VideoNode } from "./nodes/VideoNode"
import { TimelineNode } from "./nodes/TimelineNode"
import { MethodologyNode } from "./nodes/MethodologyNode"
import { BrandingNode } from "./nodes/BrandingNode"
import { StickyFooterMenuNode } from "./nodes/StickyFooterMenuNode"
import { TextNode } from "./nodes/TextNode"
import { DividerNode } from "./nodes/DividerNode"
import { TestimonialNode } from "./nodes/TestimonialNode"
import { BUILDER_TEMPLATES } from "@/lib/builder-templates"

export const Toolbox = () => {
    const { connectors, actions } = useEditor();

    const templates = [
        { id: 'RESIDENCIAL_PREMIUM', name: 'Residencial Premium', icon: Sparkles, color: 'text-orange-500' },
        { id: 'CONSULTORIA_EXPRESS', name: 'Consultoria Express', icon: FileText, color: 'text-emerald-500' },
        { id: 'PAISAGISMO', name: 'Paisagismo', icon: FileText, color: 'text-green-500' },
        { id: 'COMERCIAL', name: 'Comercial / Retail', icon: FileText, color: 'text-blue-500' },
        { id: 'REFORMA_AMBIENTE', name: 'Reforma de Ambiente', icon: FileText, color: 'text-orange-600' },
    ]

    const steps = [
        {
            title: "Passo 1: Atrair & Reter",
            description: "Chame a atenção (Hero) e construa Autoridade.",
            items: [
                {
                    name: "Capa do Projeto",
                    icon: Layout,
                    description: "Apresentação Inicial",
                    type: AwarenessNode,
                    props: { projectTitle: "Projeto Residencial", clientName: "João Silva" }
                },
                {
                    name: "Identidade Visual",
                    icon: PaletteIcon,
                    description: "Suas Cores e Logo",
                    type: BrandingNode,
                    props: { companyName: "Meu Escritório", primaryColor: "#000000", secondaryColor: "#FF4D00" }
                },
                {
                    name: "Vídeo",
                    icon: PlayCircle,
                    description: "Tour Virtual ou Pitch",
                    type: VideoNode,
                    props: {}
                },
                {
                    name: "Apresentação",
                    icon: UserCheck,
                    description: "Sobre o Escritório",
                    type: AuthorityNode,
                    props: { title: "NOSSA ABORDAGEM", content: "Criamos espaços que contam histórias..." }
                },
            ]
        },
        {
            title: "Passo 2: Desejo & Solução",
            description: "Mostre o quão bom é trabalhar com você.",
            items: [
                {
                    name: "Depoimento",
                    icon: MessageSquareQuote,
                    description: "Prova Social / Cliente",
                    type: TestimonialNode,
                    props: {}
                },
                {
                    name: "Imagem",
                    icon: ImageIcon,
                    description: "Moodboard / Ref",
                    type: ImageNode,
                    props: {}
                },
                {
                    name: "Entregáveis",
                    icon: ListChecks,
                    description: "Escopo de Projeto",
                    type: ScopeNode,
                    props: { title: "O QUE SERÁ ENTREGUE", items: [] }
                },
                {
                    name: "Metodologia",
                    icon: Share2,
                    description: "Metodologia / Passos",
                    type: MethodologyNode,
                    props: {}
                },
                {
                    name: "Cronograma",
                    icon: Clock,
                    description: "Prazos em Etapas",
                    type: TimelineNode,
                    props: {}
                },
            ]
        },
        {
            title: "Passo 3: Lógica & Fechamento",
            description: "Ancore o valor, passe segurança e venda.",
            items: [
                {
                    name: "Investimento",
                    icon: DollarSign,
                    description: "Preços e Condições",
                    type: InvestmentNode,
                    props: { title: "PROPOSTA DE INVESTIMENTO", items: [], paymentConditions: "" }
                },
                {
                    name: "Segurança Técnica",
                    icon: ShieldCheck,
                    description: "Garantias e RRT",
                    type: GuaranteeNode,
                    props: { title: "GARANTIAS TÉCNICAS", content: "Projeto executado sob norma..." }
                },
                {
                    name: "Assinatura",
                    icon: Send,
                    description: "CTA / Fechamento",
                    type: ClosingNode,
                    props: { title: "Vamos começar?", ctaText: "Aprovar Proposta" }
                },
                {
                    name: "Menu APP",
                    icon: Layout,
                    description: "Menu Fixo (Mobile)",
                    type: StickyFooterMenuNode,
                    props: {}
                }
            ]
        },
        {
            title: "Utilidades",
            description: "Blocos auxiliares para enriquecer sua proposta.",
            items: [
                {
                    name: "Texto Livre",
                    icon: AlignLeft,
                    description: "Parágrafo Customizado",
                    type: TextNode,
                    props: { content: "" }
                },
                {
                    name: "Separador",
                    icon: Minus,
                    description: "Divisor Visual",
                    type: DividerNode,
                    props: {}
                },
            ]
        }
    ]

    const handleApplyTemplate = (id: string) => {
        const template = (BUILDER_TEMPLATES as any)[id]
        if (template && confirm(`Deseja aplicar o modelo "${id}"? Isso substituirá o conteúdo atual do editor.`)) {
            actions.deserialize(JSON.stringify(template))
        }
    }

    return (
        <div className="p-4 md:p-6 pb-24 h-full">
            {/* Templates Section */}
            <div className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-4 bg-black rounded-full" />
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black font-mono">
                        Modelos de Funil
                    </h3>
                </div>
                <div className="grid grid-cols-1 gap-2">
                    {templates.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => handleApplyTemplate(t.id)}
                            className="flex items-center gap-3 p-3 bg-white border border-black/5 rounded-xl hover:border-black/20 hover:shadow-sm transition-all text-left group"
                        >
                            <div className={`p-2 bg-black/[0.03] rounded-lg group-hover:bg-black group-hover:text-white transition-colors`}>
                                <t.icon className="w-3.5 h-3.5" />
                            </div>
                            <span className="text-[11px] font-bold text-black group-hover:translate-x-0.5 transition-transform">{t.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-2 mb-6 md:mb-8">
                <div className="w-1 h-4 bg-[#FF4D00] rounded-full" />
                <h3 className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-black/60 font-mono">
                    Blocos de Construção
                </h3>
            </div>

            <div className="space-y-8 md:space-y-10">
                {steps.map((step, stepIdx) => (
                    <div key={stepIdx} className="space-y-4">
                        <div className="mb-2">
                            <h4 className="text-sm font-bold text-black tracking-tight">{step.title}</h4>
                            <p className="text-[10px] uppercase font-bold text-black/40 mt-1 tracking-widest">{step.description}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            {step.items.map((item, idx) => (
                                <div
                                    key={idx}
                                    ref={(ref) => {
                                        if (ref) connectors.create(ref, React.createElement(item.type as any, item.props as any))
                                    }}
                                    className="group flex items-center gap-4 p-3 bg-white border border-black/[0.04] rounded-2xl cursor-grab active:cursor-grabbing hover:border-black/15 hover:shadow-[0_4px_15px_rgb(0,0,0,0.03)] transition-all duration-200"
                                >
                                    <div className="p-2 bg-black/[0.03] rounded-xl group-hover:bg-black group-hover:text-white text-black/50 transition-colors">
                                        <item.icon className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-bold text-black tracking-tight group-hover:translate-x-0.5 transition-transform">{item.name}</p>
                                        <p className="text-[9px] text-black/40 uppercase font-bold tracking-wider">{item.description}</p>
                                    </div>
                                    <GripVertical className="w-3.5 h-3.5 text-black/10 group-hover:text-black/30 transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 md:mt-12 p-4 md:p-6 bg-gradient-to-br from-black/[0.02] to-transparent rounded-2xl md:rounded-[32px] border border-black/[0.06] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF4D00]/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-[#FF4D00]/10 transition-colors" />
                <p className="text-[10px] font-bold text-black/40 uppercase tracking-[0.15em] mb-2 md:mb-3 relative z-10">Psicologia de Vendas</p>
                <p className="text-xs text-black/60 leading-relaxed italic relative z-10">
                    "Arquitetos que usam esta sequência convertem <span className="text-black font-bold not-italic">40% mais</span> leads em contratos fechados."
                </p>
            </div>
        </div>
    )
}
