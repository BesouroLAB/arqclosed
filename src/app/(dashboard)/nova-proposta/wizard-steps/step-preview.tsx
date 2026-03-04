import { useState } from "react"
import { motion } from "framer-motion"
import { Monitor, Smartphone, Eye } from "lucide-react"
import { PropostaData } from "@/store/use-proposal-store"
import { LiveProposalRenderer } from "@/components/live-proposal-renderer"

interface StepPreviewProps {
    data: PropostaData
}

export default function StepPreview({ data }: StepPreviewProps) {
    const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop")

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header / Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                        <Eye className="w-6 h-6 text-black/40" />
                        Preview da Proposta Viva
                    </h2>
                    <p className="text-black/50 text-sm mt-1">Como seu cliente verá esta proposta interativa no link final.</p>
                </div>
                <div className="flex bg-black/[0.03] p-1 rounded-xl">
                    <button
                        onClick={() => setViewMode("desktop")}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${viewMode === "desktop" ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black"}`}
                    >
                        <Monitor className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setViewMode("mobile")}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${viewMode === "mobile" ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black"}`}
                    >
                        <Smartphone className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Preview Frame */}
            <div className="flex justify-center bg-black/5 p-8 rounded-[2rem] border border-black/5 overflow-hidden">
                <motion.div
                    layout
                    className={`bg-white rounded-3xl shadow-2xl overflow-hidden overflow-y-auto relative ${viewMode === "desktop" ? "w-full aspect-[4/3] max-w-5xl" : "w-[375px] h-[812px] shrink-0"}`}
                >
                    {/* Simulated "Live Link" Header */}
                    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/5 px-6 py-4 flex items-center justify-between">
                        <div className="text-xs font-bold tracking-widest text-black/40 uppercase">ArqClose Link</div>
                        <div className="px-3 py-1 bg-green-500/10 text-green-600 font-bold text-[10px] uppercase tracking-wider rounded-full flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Active
                        </div>
                    </div>

                    {/* Scale down slightly to fit the preview window if needed, or just let it scroll natively */}
                    <div className="relative transform origin-top w-full">
                        <LiveProposalRenderer data={data} isInteractive={false} />
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
