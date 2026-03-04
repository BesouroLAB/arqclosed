"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Home, Phone, MessageCircle, Info, CheckCircle, FileText, Image, ChevronRight, LayoutDashboard, Send, Link as LinkIcon, Edit, Trash2, Plus } from "lucide-react"

// Map of available icons
const ICONS: Record<string, React.ElementType> = {
    Home,
    Phone,
    MessageCircle,
    Info,
    CheckCircle,
    FileText,
    Image,
    ChevronRight,
    LayoutDashboard,
    Send
}

export interface StickyMenuItem {
    id: string
    iconName: string
    label: string
    url: string
}

export interface StickyFooterMenuProps {
    items: StickyMenuItem[]
    bgColor: string
    textColor: string
    activeColor: string
    iconSize: number
    fontSize: number
}

export const StickyFooterMenuNode = ({
    items,
    bgColor = "#ffffff",
    textColor = "#00000080",
    activeColor = "#FF4D00",
    iconSize = 24,
    fontSize = 10
}: StickyFooterMenuProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }))

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)) }}
            // We use sticky or fixed depending on canvas. Usually sticky bottom-0 works well.
            // @md:hidden hides it on desktop view
            className={`w-full sticky bottom-0 z-50 @md:hidden flex justify-around items-center border-t border-black/5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] transition-all ${selected ? "ring-2 ring-inset ring-[#FF4D00]" : ""}`}
            style={{
                backgroundColor: bgColor,
                paddingBottom: 'max(env(safe-area-inset-bottom), 12px)',
                paddingTop: '12px'
            }}
        >
            {items && items.length > 0 ? (
                items.map((item, index) => {
                    const IconComponent = ICONS[item.iconName] || FileText
                    // Simplify: first item is considered 'active' just for visual demo in editor
                    const isActive = index === 0
                    const color = isActive ? activeColor : textColor

                    return (
                        <a
                            key={item.id}
                            href={item.url || "#"}
                            onClick={(e) => {
                                // Prevent navigation in editor
                                e.preventDefault()
                            }}
                            className="flex flex-col items-center justify-center gap-1 flex-1 px-1 cursor-pointer"
                        >
                            <IconComponent size={iconSize} color={color} strokeWidth={isActive ? 2.5 : 2} />
                            <span
                                className="font-semibold text-center truncate w-full"
                                style={{ fontSize: `${fontSize}px`, color: color }}
                            >
                                {item.label}
                            </span>
                        </a>
                    )
                })
            ) : (
                <div className="w-full text-center py-2 opacity-50 text-[10px] font-bold uppercase tracking-widest">
                    Vazio. Adicione botões no painel.
                </div>
            )}

            {/* Dev Helper */}
            {selected && (
                <div className="absolute -top-10 right-4 bg-[#FF4D00] text-white px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg">
                    Menu Mobile (Rodapé)
                </div>
            )}
        </div>
    )
}

const StickyFooterMenuSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as StickyFooterMenuProps,
    }))

    const addItem = () => {
        setProp((props: any) => {
            const currentItems = props.items || [];
            if (currentItems.length >= 4) return; // limit to 4 items max
            props.items = [
                ...currentItems,
                { id: Math.random().toString(36).substr(2, 9), iconName: "Home", label: "Novo Btn", url: "#" }
            ]
        })
    }

    const updateItem = (id: string, field: keyof StickyMenuItem, value: string) => {
        setProp((props: any) => {
            const index = props.items.findIndex((i: StickyMenuItem) => i.id === id)
            if (index !== -1) {
                props.items[index] = { ...props.items[index], [field]: value }
            }
        })
    }

    const removeItem = (id: string) => {
        setProp((props: any) => {
            props.items = props.items.filter((i: StickyMenuItem) => i.id !== id)
        })
    }

    return (
        <div className="space-y-6">
            <div className="p-4 bg-black/5 rounded-xl border border-black/5">
                <p className="text-[10px] font-bold text-black/50 uppercase tracking-widest mb-1.5 text-center">Como funciona?</p>
                <p className="text-xs text-black/60 leading-relaxed text-center">
                    Este menu fica fixado no rodapé apenas na <b>visualização mobile</b>. Ideal para atalhos como WhatsApp, Início ou Aprovar Proposta.
                </p>
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <label className="block text-xs font-bold text-black/50 uppercase tracking-widest">Botões (Máx: 4)</label>
                    <button
                        onClick={addItem}
                        disabled={props.items?.length >= 4}
                        className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#FF4D00] hover:bg-[#FF4D00]/10 px-2 py-1 rounded transition-colors disabled:opacity-50"
                    >
                        <Plus className="w-3 h-3" /> Add Botão
                    </button>
                </div>

                <div className="space-y-4">
                    {props.items && props.items.map((item, idx) => (
                        <div key={item.id} className="p-4 bg-black/5 rounded-2xl border border-black/5 relative group space-y-3">
                            <button
                                onClick={() => removeItem(item.id)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-black/10 rounded-full flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Rótulo</label>
                                    <input
                                        type="text"
                                        value={item.label}
                                        onChange={(e) => updateItem(item.id, "label", e.target.value)}
                                        className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Ícone</label>
                                    <select
                                        value={item.iconName}
                                        onChange={(e) => updateItem(item.id, "iconName", e.target.value)}
                                        className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                    >
                                        {Object.keys(ICONS).map(icon => (
                                            <option key={icon} value={icon}>{icon}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5 flex items-center gap-1"><LinkIcon className="w-3 h-3" /> Link / Destino</label>
                                <input
                                    type="text"
                                    value={item.url}
                                    onChange={(e) => updateItem(item.id, "url", e.target.value)}
                                    placeholder="https://..."
                                    className="w-full bg-white border-transparent rounded-lg px-3 py-2 text-xs font-mono focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-6 border-t border-black/5 space-y-4">
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-4">Aparência do Menu</label>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Tamanho Índice</label>
                        <input
                            type="number"
                            value={props.fontSize}
                            onChange={(e) => setProp((p) => p.fontSize = parseInt(e.target.value))}
                            className="w-full p-2 bg-black/5 rounded-xl text-xs outline-none focus:border-[#FF4D00] border border-transparent"
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Tamanho Ícone</label>
                        <input
                            type="number"
                            value={props.iconSize}
                            onChange={(e) => setProp((p) => p.iconSize = parseInt(e.target.value))}
                            className="w-full p-2 bg-black/5 rounded-xl text-xs outline-none focus:border-[#FF4D00] border border-transparent"
                        />
                    </div>
                </div>

                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Cor Fundo</label>
                        <div className="flex rounded-lg overflow-hidden border border-black/10">
                            <input type="color" value={props.bgColor} onChange={(e) => setProp(p => p.bgColor = e.target.value)} className="w-8 h-8 p-0 border-0" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Cor Inativa</label>
                        <div className="flex rounded-lg overflow-hidden border border-black/10">
                            <input type="color" value={props.textColor} onChange={(e) => setProp(p => p.textColor = e.target.value)} className="w-8 h-8 p-0 border-0" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Cor Ativa (Destaque)</label>
                        <div className="flex rounded-lg overflow-hidden border border-black/10">
                            <input type="color" value={props.activeColor} onChange={(e) => setProp(p => p.activeColor = e.target.value)} className="w-8 h-8 p-0 border-0" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

StickyFooterMenuNode.craft = {
    displayName: "Menu Mobile APP",
    props: {
        items: [
            { id: "1", iconName: "Home", label: "Início", url: "#" },
            { id: "2", iconName: "CheckCircle", label: "Aprovar", url: "#" },
            { id: "3", iconName: "MessageCircle", label: "Dúvidas", url: "https://wa.me/5511999999999" }
        ],
        bgColor: '#ffffff',
        textColor: '#00000060',
        activeColor: '#FF4D00',
        iconSize: 22,
        fontSize: 10
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: StickyFooterMenuSettings,
    },
}
