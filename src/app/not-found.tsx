import Link from "next/link"
import { ArrowLeft, Sparkles } from "lucide-react"

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-black/10">
                <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-6xl font-bold tracking-tighter text-black mb-4">404</h1>
            <p className="text-lg text-black/40 font-medium max-w-sm mb-12 italic">
                A página que você procura parece ter sido movida ou não existe mais. Ou talvez seja apenas um erro na planta.
            </p>
            <Link
                href="/"
                className="px-8 py-4 bg-black text-white rounded-full font-bold text-sm tracking-wide hover:bg-[#FF4D00] transition-colors shadow-xl shadow-black/10 flex items-center gap-2"
            >
                <ArrowLeft className="w-4 h-4" />
                Voltar para o ArqClose
            </Link>
        </div>
    )
}
