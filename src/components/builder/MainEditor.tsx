"use client"

import React, { useState } from "react"
import { Editor, Frame, Element, useEditor } from "@craftjs/core"
import { Toolbox } from "./Toolbox"
import { SettingsPanel } from "./SettingsPanel"
import { Container } from "./Container"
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
import { RenderNode } from "./RenderNode"
import { RuleEnforcer } from "./RuleEnforcer"
import { Save, Loader2, Monitor, Smartphone, Undo2, Redo2, Trash2, ArrowLeft } from "lucide-react"
import { BUILDER_TEMPLATES } from "@/lib/builder-templates"
import { TemplateModal, TemplateChoice } from "./TemplateModal"
import { useProposalStore } from "@/store/use-proposal-store"

interface MainEditorProps {
    initialData?: string
    onSave: (data: string) => Promise<void>
    onBack?: () => void
}

// Helper component to access Craft.js query
const RenderSaveButton = ({ onSave, isSaving, setIsSaving }: any) => {
    const { query } = useEditor();

    const handleSave = async () => {
        setIsSaving(true)
        try {
            const data = query.serialize()
            await onSave(data)
        } catch (error) {
            console.error(error)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-bold tracking-tight hover:bg-[#FF4D00] transition-all disabled:opacity-50 shadow-xl shadow-black/10"
        >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isSaving ? "Salvando..." : "Salvar Proposta"}
        </button>
    )
}

// Topbar actions (Undo / Redo / Clear)
const TopbarActions = () => {
    const { canUndo, canRedo, actions } = useEditor((state, query) => ({
        canUndo: query.history.canUndo(),
        canRedo: query.history.canRedo(),
    }))

    const handleClear = () => {
        if (confirm("Tem certeza que deseja limpar todo o canvas? (Isso manterá apenas a área base)")) {
            // Use an empty ROOT structure with correct types
            const cleanState = {
                ROOT: {
                    type: { resolvedName: 'Container' },
                    isCanvas: true,
                    props: {},
                    displayName: 'Página',
                    custom: {},
                    hidden: false,
                    parent: null,
                    nodes: [],
                    linkedNodes: {}
                }
            }
            actions.deserialize(JSON.stringify(cleanState))
        }
    }

    return (
        <div className="flex items-center gap-1 bg-black/[0.03] p-1 rounded-xl border border-black/[0.04]">
            <button
                disabled={!canUndo}
                onClick={() => actions.history.undo()}
                className="p-2 rounded-lg transition-all text-black/40 hover:text-black hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent"
                title="Desfazer"
            >
                <Undo2 className="w-4 h-4" />
            </button>
            <button
                disabled={!canRedo}
                onClick={() => actions.history.redo()}
                className="p-2 rounded-lg transition-all text-black/40 hover:text-black hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent"
                title="Refazer"
            >
                <Redo2 className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-black/10 mx-1" />
            <button
                onClick={handleClear}
                className="p-2 rounded-lg transition-all text-red-500/50 hover:text-red-500 hover:bg-red-50"
                title="Limpar Tela"
            >
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
    )
}

// Helper to load templates into the editor dynamically after it's mounted
const TemplateLoader = ({ jsonToLoad, onLoaded }: { jsonToLoad?: string, onLoaded: () => void }) => {
    const { actions } = useEditor()

    React.useEffect(() => {
        // Only deserialize if it's a non-empty string that looks like JSON
        if (jsonToLoad && typeof jsonToLoad === 'string' && jsonToLoad.trim().startsWith('{')) {
            try {
                actions.deserialize(jsonToLoad)
                onLoaded()
            } catch (e) {
                console.error("Failed to load template:", e)
            }
        } else if (jsonToLoad) {
            // If it's something else but truthy, just clear it to avoid loops
            onLoaded()
        }
    }, [jsonToLoad, actions, onLoaded])

    return null
}

export const MainEditor = ({ initialData, onSave, onBack }: MainEditorProps) => {
    const { data: proposalData, updateData } = useProposalStore()
    const [isSaving, setIsSaving] = useState(false)
    const [jsonToLoad, setJsonToLoad] = useState<string | undefined>(
        typeof initialData === 'string' && initialData.startsWith('{') ? initialData : undefined
    )
    const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop")
    const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(!initialData || (typeof initialData === 'string' && initialData.length < 10))

    const handleTemplateSelect = (choice: TemplateChoice) => {
        if (choice === 'BLANK') {
            setIsTemplateModalOpen(false)
            return
        }

        const templateKey = choice as keyof typeof BUILDER_TEMPLATES
        const template = BUILDER_TEMPLATES[templateKey]
        if (template) {
            setJsonToLoad(JSON.stringify(template))
        }
        setIsTemplateModalOpen(false)
    }

    return (
        <Editor
            onRender={RenderNode}
            resolver={{
                Container,
                AwarenessNode,
                AuthorityNode,
                ScopeNode,
                InvestmentNode,
                GuaranteeNode,
                ClosingNode,
                ImageNode,
                VideoNode,
                TimelineNode,
                MethodologyNode,
                BrandingNode,
                StickyFooterMenuNode,
                TextNode,
                DividerNode,
                TestimonialNode
            }}
        >
            <div className="flex flex-col h-screen bg-white overflow-hidden font-sans">
                <RuleEnforcer />
                <TemplateLoader
                    jsonToLoad={jsonToLoad}
                    onLoaded={() => setJsonToLoad(undefined)}
                />

                <TemplateModal
                    isOpen={isTemplateModalOpen}
                    onClose={() => setIsTemplateModalOpen(false)}
                    onSelect={handleTemplateSelect}
                />

                <header className="h-16 md:h-20 border-b border-black/[0.04] px-4 md:px-8 flex items-center justify-between bg-white/80 backdrop-blur-xl z-50">
                    <div className="flex items-center gap-4 md:gap-8 overflow-x-auto no-scrollbar">
                        <div className="flex items-center gap-2 md:gap-4 shrink-0">
                            {onBack && (
                                <button
                                    onClick={onBack}
                                    className="w-8 h-8 md:w-10 md:h-10 bg-black/5 hover:bg-black/10 rounded-xl flex items-center justify-center transition-colors text-black/40 hover:text-black mr-2"
                                    title="Voltar / Sair"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                            )}
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-black rounded-xl flex items-center justify-center shadow-lg shadow-black/10 group cursor-pointer hover:bg-[#FF4D00] transition-colors">
                                <span className="text-white font-black text-lg md:text-xl tracking-tighter">A</span>
                            </div>
                            <div className="hidden md:flex flex-col">
                                <h2 className="text-sm font-black tracking-tight text-black uppercase">ArqClose <span className="text-[#FF4D00]">Editor</span></h2>
                                <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em]">Motor de Proposta Viva</span>
                            </div>
                        </div>

                        <div className="h-6 md:h-8 w-px bg-black/5 mx-2" />

                        <div className="flex flex-col min-w-[200px] md:min-w-[300px]">
                            <label className="text-[9px] font-bold text-black/20 uppercase tracking-[0.2em] mb-0.5 ml-1">Nome da Proposta</label>
                            <input
                                type="text"
                                value={proposalData.nome || ""}
                                onChange={(e) => updateData({ nome: e.target.value })}
                                placeholder="Dê um nome para esta proposta..."
                                className="bg-transparent border-none outline-none text-sm font-bold text-black placeholder:text-black/10 px-1 py-0.5 focus:ring-0"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 md:gap-4 shrink-0">
                            <div className="hidden md:flex flex-col items-end mr-4">
                                <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Status</span>
                                <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                    Sincronizado
                                </span>
                            </div>

                            <div className="flex items-center gap-2 md:gap-4 mr-2 md:mr-4">
                                <TopbarActions />

                                <div className="flex items-center gap-1 bg-black/[0.03] p-1 rounded-xl border border-black/[0.04]">
                                    <button
                                        onClick={() => setViewport("desktop")}
                                        className={`p-2 rounded-lg transition-all ${viewport === "desktop" ? "bg-white text-black shadow-sm" : "text-black/40 hover:text-black hover:bg-black/5"}`}
                                        title="Visualização Desktop"
                                    >
                                        <Monitor className="w-4 h-4 md:w-5 md:h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewport("mobile")}
                                        className={`p-2 rounded-lg transition-all ${viewport === "mobile" ? "bg-white text-black shadow-sm" : "text-black/40 hover:text-black hover:bg-black/5"}`}
                                        title="Visualização Mobile"
                                    >
                                        <Smartphone className="w-4 h-4 md:w-5 md:h-5" />
                                    </button>
                                </div>
                            </div>

                            <RenderSaveButton onSave={onSave} isSaving={isSaving} setIsSaving={setIsSaving} />
                        </div>
                    </div>
                </header>

                <div className="flex flex-1 overflow-hidden relative">
                    <aside className="hidden lg:block w-80 border-r border-black/[0.04] bg-[#FBFBFB] overflow-y-auto shrink-0 z-20">
                        <Toolbox />
                    </aside>

                    <main className="flex-1 overflow-y-auto bg-[#F9F9F9] relative group flex flex-col items-center min-w-0 no-scrollbar">
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />

                        <div className={`relative z-10 p-4 md:p-12 min-h-full flex justify-center transition-all duration-500 ease-in-out w-full`}>
                            <div className={`transition-all duration-500 ease-in-out w-full ${viewport === "mobile" ? "max-w-[440px]" : "max-w-[1280px]"}`}>
                                {viewport === "mobile" ? (
                                    <div className="relative mx-auto border-[12px] border-black rounded-[56px] shadow-[0_40px_100px_rgba(0,0,0,0.15)] h-[820px] bg-white overflow-hidden flex flex-col my-4">
                                        {/* Dynamic Island */}
                                        <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-center z-50 pointer-events-none">
                                            <div className="w-32 h-7 bg-black rounded-b-3xl" />
                                        </div>
                                        <div className="flex-1 overflow-y-auto no-scrollbar pt-10">
                                            <Frame>
                                                <Element is={Container} canvas />
                                            </Frame>
                                        </div>
                                        {/* Home Indicator */}
                                        <div className="h-6 flex items-center justify-center bg-white shrink-0 border-t border-black/[0.02]">
                                            <div className="w-32 h-1.5 bg-black/[0.08] rounded-full" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-white border border-black/[0.08] rounded-2xl shadow-2xl overflow-hidden flex flex-col h-fit min-h-[800px] mb-20">
                                        {/* Browser Header */}
                                        <div className="h-11 bg-[#F5F5F5] border-b border-black/[0.05] flex items-center px-4 gap-3 shrink-0">
                                            <div className="flex gap-1.5">
                                                <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner" />
                                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-inner" />
                                                <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner" />
                                            </div>
                                            <div className="ml-4 flex-1 max-w-[400px] h-7 bg-white rounded-lg border border-black/[0.04] flex items-center px-3 gap-2">
                                                <div className="w-2 h-2 rounded-full bg-black/5" />
                                                <div className="h-2 w-32 bg-black/5 rounded-full" />
                                            </div>
                                        </div>

                                        <div className="flex-1 bg-white">
                                            <Frame>
                                                <Element is={Container} canvas />
                                            </Frame>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>

                    <aside className="hidden md:block w-96 xl:w-[400px] border-l border-black/[0.04] bg-white overflow-y-auto shadow-[-20px_0_50px_rgba(0,0,0,0.02)] shrink-0 z-20">
                        <SettingsPanel />
                    </aside>
                </div>
            </div>
        </Editor>
    )
}
