import { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Target, Lightbulb, Compass } from "lucide-react"

export const metadata: Metadata = {
    title: "Sobre | ArqClose — A Arquitetura do Fechamento",
    description: "Conheça a história do ArqClose: por que criamos uma plataforma de propostas interativas para arquitetos.",
}

export default function SobrePage() {
    return (
        <div className="max-w-4xl mx-auto px-6">
            {/* Hero */}
            <section className="pt-12 pb-16">
                <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-widest text-black/40 uppercase">
                        sobre / arqclose.origin
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
                    Propostas que{" "}
                    <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">
                        fecham projetos.
                    </span>
                </h1>
                <p className="text-lg text-black/50 leading-relaxed max-w-2xl">
                    O ArqClose nasceu de uma frustração: por que arquitetos tão talentosos perdem projetos por causa de propostas em PDF? Decidimos resolver isso.
                </p>
            </section>

            {/* Story */}
            <section className="mb-20">
                <div className="prose prose-lg max-w-none prose-p:text-black/60 prose-p:leading-relaxed prose-headings:tracking-tight">
                    <h2>A História</h2>
                    <p>
                        Tudo começou quando percebemos um padrão: escritórios de arquitetura fantásticos estavam perdendo projetos não por falta de talento, mas por falhas na apresentação comercial.
                    </p>
                    <p>
                        Propostas enviadas como PDF — estáticas, impossíveis de rastrear, sem nenhum feedback do cliente. O arquiteto enviava e ficava no escuro, esperando uma resposta que muitas vezes nunca vinha.
                    </p>
                    <p>
                        Criamos o ArqClose para resolver exatamente isso: transformar propostas em experiências interativas com tracking em tempo real, heatmaps de engajamento e aprovação digital com um clique.
                    </p>

                    <h2>Nossa Missão</h2>
                    <p>
                        Empoderar arquitetos com ferramentas inteligentes para que possam focar no que fazem de melhor — projetar — enquanto a tecnologia cuida da parte comercial.
                    </p>
                </div>
            </section>

            {/* Values */}
            <section className="mb-20">
                <h2 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-6 font-mono">
                    Nossos Princípios
                </h2>
                <div className="grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: Target, title: "Resultados, não features", desc: "Cada funcionalidade existe para ajudar você a fechar mais projetos." },
                        { icon: Lightbulb, title: "IA como aliada", desc: "Inteligência artificial para amplificar seu talento, não substituí-lo." },
                        { icon: Compass, title: "Simplicidade radical", desc: "Se não é intuitivo, não é bom o suficiente. Complexidade é fácil — simplicidade exige esforço." },
                    ].map((v, i) => (
                        <div key={i} className="p-6 bg-white border border-black/[0.06] rounded-2xl">
                            <div className="w-10 h-10 rounded-xl bg-black/[0.04] flex items-center justify-center mb-4">
                                <v.icon className="w-5 h-5 text-black/50" />
                            </div>
                            <h3 className="font-bold text-sm mb-2">{v.title}</h3>
                            <p className="text-xs text-black/50 leading-relaxed">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mb-20">
                <div className="bg-black rounded-2xl p-10 text-center">
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                        Pronto para transformar suas propostas?
                    </h3>
                    <p className="text-white/40 mb-6 text-sm">30 dias grátis. Sem cartão. Sem compromisso.</p>
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FF4D00] text-white rounded-full font-bold text-sm hover:bg-[#FF6600] transition-colors"
                    >
                        Teste Grátis 30 Dias <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    )
}
