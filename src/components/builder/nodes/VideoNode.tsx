"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { PlayCircle } from "lucide-react"

export interface VideoProps {
    url: string
    title: string
}

const getEmbedUrl = (url: string) => {
    if (!url) return ""

    // Simple YouTube parsing
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
        const videoId = url.split("v=")[1]?.split("&")[0] || url.split("youtu.be/")[1]
        return `https://www.youtube.com/embed/${videoId}`
    }

    // Simple Vimeo parsing
    if (url.includes("vimeo.com")) {
        const videoId = url.split("vimeo.com/")[1]
        return `https://player.vimeo.com/video/${videoId}`
    }

    return url;
}

export const VideoNode = ({ url, title }: VideoProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }))

    const embedUrl = getEmbedUrl(url)

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)) }}
            className={`w-full relative rounded-3xl overflow-hidden border-2 transition-all ${selected ? "border-[#FF4D00] shadow-[0_0_0_4px_rgba(255,77,0,0.1)]" : "border-transparent"
                } bg-black/5 flex flex-col items-center justify-center`}
        >
            {embedUrl ? (
                <div className="w-full aspect-video">
                    <iframe
                        src={embedUrl}
                        title={title || "Video Player"}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-3 p-8 md:p-16 text-black/30 w-full aspect-video justify-center text-center">
                    <PlayCircle className="w-10 h-10 md:w-12 md:h-12 opacity-50" />
                    <p className="text-xs md:text-sm font-medium">Selecione este bloco e adicione uma URL do YouTube ou Vimeo</p>
                </div>
            )}

            {title && (
                <div className="absolute top-0 inset-x-0 p-3 md:p-4 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
                    <p className="text-white text-xs md:text-sm font-bold tracking-tight">{title}</p>
                </div>
            )}

            {selected && (
                <div className="absolute bottom-4 right-4 bg-[#FF4D00] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg z-10">
                    Módulo de Vídeo
                </div>
            )}
        </div>
    )
}

const VideoSettings = () => {
    const { actions: { setProp }, url, title } = useNode((node) => ({
        url: node.data.props.url,
        title: node.data.props.title,
    }))

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">URL do Vídeo (YouTube/Vimeo)</label>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setProp((props: VideoProps) => props.url = e.target.value)}
                    placeholder="Ex: https://www.youtube.com/watch?v=..."
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div>
                <label className="block text-xs font-bold text-black/50 uppercase tracking-widest mb-2">Título do Vídeo (Opcional)</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setProp((props: VideoProps) => props.title = e.target.value)}
                    placeholder="Ex: Tour Virtual 3D"
                    className="w-full bg-black/5 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all outline-none"
                />
            </div>

            <div className="p-4 bg-black/[0.02] rounded-xl border border-dashed border-black/10">
                <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1.5">Recomendação Estratégica</p>
                <p className="text-xs text-black/50 leading-relaxed italic">
                    Utilize vídeos de até 2 minutos (Walkthroughs ou Renders) para reter a atenção e acelerar a decisão emocional do cliente.
                </p>
            </div>
        </div>
    )
}

VideoNode.craft = {
    displayName: 'Vídeo / Render',
    props: {
        url: "",
        title: "",
    },
    rules: {
        canDrag: () => true,
    },
    related: {
        settings: VideoSettings,
    },
}
