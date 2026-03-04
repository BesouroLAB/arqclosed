import { Sparkles } from "lucide-react"

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center py-40 text-center">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 shadow-2xl shadow-black/10 animate-pulse">
                <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-[0.4em] text-black/20 uppercase font-mono animate-pulse">ArqClose</span>
                <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-ping" />
            </div>
        </div>
    )
}
