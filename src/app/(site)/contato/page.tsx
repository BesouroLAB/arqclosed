import { Metadata } from "next"
import { Mail, MapPin, MessageCircle } from "lucide-react"

export const metadata: Metadata = {
    title: "Contato | ArqClose",
    description: "Entre em contato com a equipe ArqClose. Estamos prontos para ajudar.",
}

export default function ContatoPage() {
    return (
        <div className="max-w-4xl mx-auto px-6">
            <section className="pt-12 pb-16">
                <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-widest text-black/40 uppercase">
                        contato / suporte.arqclose
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                    Fale com a{" "}
                    <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">
                        gente.
                    </span>
                </h1>
                <p className="text-lg text-black/50 font-medium max-w-xl">
                    Dúvidas, sugestões ou parcerias? Estamos aqui para ajudar.
                </p>
            </section>

            <div className="grid md:grid-cols-[1fr_280px] gap-12 mb-20">
                {/* Form */}
                <form className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[11px] font-bold tracking-widest text-black/40 uppercase mb-2 font-mono">Nome</label>
                            <input
                                type="text"
                                placeholder="Seu nome"
                                className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-black placeholder:text-black/25 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/20 focus:border-[#FF4D00]/30 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold tracking-widest text-black/40 uppercase mb-2 font-mono">E-mail</label>
                            <input
                                type="email"
                                placeholder="seu@email.com"
                                className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-black placeholder:text-black/25 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/20 focus:border-[#FF4D00]/30 transition-all"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[11px] font-bold tracking-widest text-black/40 uppercase mb-2 font-mono">Assunto</label>
                        <select className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/20 focus:border-[#FF4D00]/30 transition-all">
                            <option>Dúvida sobre planos</option>
                            <option>Suporte técnico</option>
                            <option>Parceria comercial</option>
                            <option>Outro assunto</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-[11px] font-bold tracking-widest text-black/40 uppercase mb-2 font-mono">Mensagem</label>
                        <textarea
                            rows={5}
                            placeholder="Conte como podemos ajudar..."
                            className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-black placeholder:text-black/25 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/20 focus:border-[#FF4D00]/30 transition-all resize-none"
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-7 py-3.5 bg-black text-white rounded-xl font-bold text-sm tracking-wide hover:bg-[#FF4D00] transition-colors"
                    >
                        Enviar Mensagem →
                    </button>
                </form>

                {/* Info */}
                <div className="space-y-6">
                    {[
                        { icon: Mail, label: "E-mail", value: "contato@arqclose.com" },
                        { icon: MessageCircle, label: "WhatsApp", value: "+55 (11) 99999-0000" },
                        { icon: MapPin, label: "Localização", value: "São Paulo, SP — Brasil" },
                    ].map((item, i) => (
                        <div key={i} className="p-5 bg-white border border-black/[0.06] rounded-2xl">
                            <div className="flex items-center gap-3 mb-2">
                                <item.icon className="w-4 h-4 text-[#FF4D00]" />
                                <span className="text-[10px] font-bold tracking-widest text-black/30 uppercase font-mono">{item.label}</span>
                            </div>
                            <p className="text-sm font-medium text-black">{item.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
