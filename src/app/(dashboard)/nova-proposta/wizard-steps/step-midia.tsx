"use client"

import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, ImagePlus, Mountain, Layout, Palette, Camera, Home, Layers, FolderOpen } from "lucide-react"
import { PropostaData, ImagemProjeto } from "@/store/use-proposal-store"

interface StepMidiaProps {
    data: PropostaData
    updateData: (partial: Partial<PropostaData>) => void
}

const CATEGORIAS: { key: ImagemProjeto["categoria"]; label: string; icon: any; desc: string }[] = [
    { key: "terreno", label: "Terreno / Local", icon: Mountain, desc: "Fotos do terreno ou local existente" },
    { key: "referencia", label: "Referências", icon: Palette, desc: "Imagens de inspiração para o projeto" },
    { key: "render", label: "Renderizações", icon: Layers, desc: "Maquetes 3D e renders do projeto" },
    { key: "planta", label: "Plantas / Projetos", icon: Layout, desc: "Plantas baixas, cortes e detalhes" },
    { key: "moodboard", label: "Moodboard", icon: Palette, desc: "Paleta de cores, materiais e conceito" },
    { key: "foto_obra", label: "Fotos de Obra", icon: Camera, desc: "Registro fotográfico da execução" },
    { key: "outro", label: "Outros", icon: FolderOpen, desc: "Documentos e imagens diversas" },
]

export default function StepMidia({ data, updateData }: StepMidiaProps) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [dragOver, setDragOver] = useState(false)
    const [categoriaAtiva, setCategoriaAtiva] = useState<ImagemProjeto["categoria"]>("terreno")
    const [editandoLegenda, setEditandoLegenda] = useState<string | null>(null)

    const handleFiles = (files: FileList | null) => {
        if (!files) return
        const newImages: ImagemProjeto[] = []
        Array.from(files).forEach((file) => {
            if (file.type.startsWith("image/")) {
                const url = URL.createObjectURL(file)
                newImages.push({
                    id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                    url,
                    legenda: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
                    categoria: categoriaAtiva,
                    arquivo: file,
                })
            }
        })
        updateData({ imagens: [...data.imagens, ...newImages] })
    }

    const removeImage = (id: string) => {
        updateData({ imagens: data.imagens.filter((img) => img.id !== id) })
    }

    const updateLegenda = (id: string, legenda: string) => {
        updateData({
            imagens: data.imagens.map((img) => (img.id === id ? { ...img, legenda } : img)),
        })
    }

    const updateCategoria = (id: string, categoria: ImagemProjeto["categoria"]) => {
        updateData({
            imagens: data.imagens.map((img) => (img.id === id ? { ...img, categoria } : img)),
        })
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setDragOver(false)
        handleFiles(e.dataTransfer.files)
    }

    const imagensFiltradas = data.imagens.filter(
        (img) => categoriaAtiva === "outro" ? true : img.categoria === categoriaAtiva
    )
    const totalPorCategoria = (cat: ImagemProjeto["categoria"]) => data.imagens.filter((i) => i.categoria === cat).length

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] text-black/40 uppercase font-mono mb-1">
                    Galeria do Projeto
                </label>
                <p className="text-sm text-black/40 mb-4">
                    Organize suas imagens por categoria. Cada categoria aparecerá como uma seção na proposta final.
                </p>
            </div>

            {/* Categoria tabs */}
            <div className="flex flex-wrap gap-2">
                {CATEGORIAS.map((cat) => {
                    const count = totalPorCategoria(cat.key)
                    const Icon = cat.icon
                    return (
                        <button
                            key={cat.key}
                            onClick={() => setCategoriaAtiva(cat.key)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold tracking-tight transition-all ${categoriaAtiva === cat.key
                                ? "bg-black text-white"
                                : "bg-black/[0.03] text-black/40 hover:text-black/60 border border-black/[0.04]"
                                }`}
                        >
                            <Icon className="w-3.5 h-3.5" />
                            {cat.label}
                            {count > 0 && (
                                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${categoriaAtiva === cat.key ? "bg-white/20 text-white" : "bg-[#FF4D00]/10 text-[#FF4D00]"
                                    }`}>
                                    {count}
                                </span>
                            )}
                        </button>
                    )
                })}
            </div>

            {/* Category description */}
            <div className="px-4 py-3 bg-black/[0.02] rounded-xl border border-black/[0.04]">
                <p className="text-xs text-black/50">
                    <span className="font-bold text-black/60">
                        {CATEGORIAS.find((c) => c.key === categoriaAtiva)?.label}:
                    </span>{" "}
                    {CATEGORIAS.find((c) => c.key === categoriaAtiva)?.desc}
                </p>
            </div>

            {/* Drop zone */}
            <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${dragOver
                    ? "border-[#FF4D00] bg-[#FF4D00]/[0.03]"
                    : "border-black/[0.08] hover:border-black/15 bg-black/[0.01]"
                    }`}
            >
                <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFiles(e.target.files)}
                    className="hidden"
                />
                <div className="flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? "bg-[#FF4D00]/10" : "bg-black/[0.03]"
                        }`}>
                        <Upload className={`w-5 h-5 ${dragOver ? "text-[#FF4D00]" : "text-black/30"}`} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-black/60 tracking-tight">
                            Arraste imagens ou <span className="text-[#FF4D00]">clique para selecionar</span>
                        </p>
                        <p className="text-xs text-black/30 mt-0.5">
                            JPG, PNG, WEBP · As imagens serão adicionadas à categoria <span className="font-bold">{CATEGORIAS.find((c) => c.key === categoriaAtiva)?.label}</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Images in current category */}
            {imagensFiltradas.length > 0 && (
                <div className="space-y-3">
                    <p className="text-[11px] font-bold tracking-[0.15em] text-black/30 uppercase font-mono">
                        {imagensFiltradas.length} {imagensFiltradas.length === 1 ? "imagem" : "imagens"} em {CATEGORIAS.find((c) => c.key === categoriaAtiva)?.label}
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <AnimatePresence>
                            {imagensFiltradas.map((img) => (
                                <motion.div
                                    key={img.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="relative rounded-xl overflow-hidden group border border-black/[0.06] bg-white"
                                >
                                    <div className="aspect-[4/3] relative">
                                        <img src={img.url} alt={img.legenda} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <button
                                            onClick={() => removeImage(img.id)}
                                            className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    {/* Legend */}
                                    <div className="p-3">
                                        {editandoLegenda === img.id ? (
                                            <input
                                                type="text"
                                                value={img.legenda}
                                                onChange={(e) => updateLegenda(img.id, e.target.value)}
                                                onBlur={() => setEditandoLegenda(null)}
                                                onKeyDown={(e) => e.key === "Enter" && setEditandoLegenda(null)}
                                                autoFocus
                                                className="w-full text-xs font-medium text-black bg-black/[0.03] rounded-lg px-2 py-1.5 outline-none focus:ring-1 focus:ring-[#FF4D00]/20 border border-black/[0.06]"
                                            />
                                        ) : (
                                            <p
                                                onClick={() => setEditandoLegenda(img.id)}
                                                className="text-xs font-medium text-black/60 truncate cursor-text hover:text-black transition-colors"
                                                title="Clique para editar a legenda"
                                            >
                                                {img.legenda || "Clique para adicionar legenda..."}
                                            </p>
                                        )}
                                        {/* Category badge */}
                                        <div className="mt-1.5 flex items-center gap-1.5">
                                            <select
                                                value={img.categoria}
                                                onChange={(e) => updateCategoria(img.id, e.target.value as ImagemProjeto["categoria"])}
                                                className="text-[10px] font-bold text-black/30 bg-black/[0.02] rounded px-1.5 py-0.5 border border-black/[0.04] outline-none cursor-pointer"
                                            >
                                                {CATEGORIAS.map((c) => (
                                                    <option key={c.key} value={c.key}>{c.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Add more */}
                        <button
                            onClick={() => inputRef.current?.click()}
                            className="aspect-[4/3] rounded-xl border-2 border-dashed border-black/[0.08] flex flex-col items-center justify-center gap-2 text-black/20 hover:text-[#FF4D00] hover:border-[#FF4D00]/20 transition-all"
                        >
                            <ImagePlus className="w-6 h-6" />
                            <span className="text-xs font-bold tracking-tight">Adicionar</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Total summary */}
            {data.imagens.length > 0 && (
                <div className="p-4 rounded-xl bg-black/[0.02] border border-black/[0.04]">
                    <p className="text-xs font-bold text-black/50 tracking-tight mb-2">Resumo da Galeria</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {CATEGORIAS.map((cat) => {
                            const count = totalPorCategoria(cat.key)
                            if (count === 0) return null
                            return (
                                <span key={cat.key} className="text-xs text-black/40">
                                    <span className="font-bold text-black/60">{count}</span> {cat.label}
                                </span>
                            )
                        })}
                        <span className="text-xs text-[#FF4D00] font-bold">
                            Total: {data.imagens.length} {data.imagens.length === 1 ? "imagem" : "imagens"}
                        </span>
                    </div>
                </div>
            )}

            {/* Empty state */}
            {data.imagens.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-xs text-black/30 font-mono tracking-wider">
                        Nenhuma imagem adicionada · Esta etapa é opcional
                    </p>
                </div>
            )}
        </div>
    )
}
