import { Metadata } from "next"
import Link from "next/link"
import { Check, ArrowRight, X, Sparkles, Shield, Zap, Crown } from "lucide-react"

export const metadata: Metadata = {
    title: "Preços | ArqClose — Planos para Arquitetos",
    description: "Conheça os planos ArqClose: Solo, Studio e Elite. Propostas interativas com tracking, IA e aprovação digital.",
}

const plans = [
    {
        name: "Solo",
        description: "Para arquitetos independentes começando a profissionalizar suas propostas.",
        price: "47",
        period: "/mês",
        accent: false,
        cta: "Começar Teste Grátis",
        features: [
            { text: "Até 5 propostas ativas", included: true },
            { text: "Tracking de visualizações", included: true },
            { text: "Templates básicos", included: true },
            { text: "Aprovação digital", included: true },
            { text: "IA para memoriais", included: true },
            { text: "Heatmaps", included: false },
            { text: "Relatório avançado", included: false },
            { text: "API & Integrações", included: false },
        ],
    },
    {
        name: "Studio",
        description: "Para escritórios que querem escalar com inteligência e dados.",
        price: "197",
        period: "/mês",
        accent: true,
        badge: "Mais Popular",
        cta: "Começar Teste Grátis",
        features: [
            { text: "Propostas ilimitadas", included: true },
            { text: "Tracking + Heatmaps", included: true },
            { text: "Templates premium", included: true },
            { text: "Aprovação digital + assinatura", included: true },
            { text: "IA para memoriais e argumentos", included: true },
            { text: "Relatórios avançados", included: true },
            { text: "Até 3 usuários", included: true },
            { text: "API & Integrações", included: false },
        ],
    },
    {
        name: "Elite",
        description: "Para escritórios de alta performance que precisam de controle total.",
        price: "497",
        period: "/mês",
        accent: false,
        cta: "Falar com Consultor",
        features: [
            { text: "Tudo do Studio", included: true },
            { text: "Usuários ilimitados", included: true },
            { text: "API & Integrações", included: true },
            { text: "White-label (sua marca)", included: true },
            { text: "Suporte prioritário", included: true },
            { text: "Onboarding dedicado", included: true },
            { text: "Dashboard personalizado", included: true },
            { text: "SLA de 99.9%", included: true },
        ],
    },
]

export default function PrecosPage() {
    return (
        <div className="max-w-6xl mx-auto px-6">
            {/* Hero */}
            <section className="pt-12 pb-16 text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-widest text-black/40 uppercase">
                        preços / planos.arqclose
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                    Invista em propostas que{" "}
                    <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">
                        fecham.
                    </span>
                </h1>
                <p className="text-lg text-black/50 font-medium max-w-xl mx-auto mb-3">
                    Todos os planos incluem 30 dias grátis para testar. Sem cartão de crédito.
                </p>
            </section>

            {/* Plans */}
            <section className="mb-20">
                <div className="grid md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative rounded-[1.5rem] border p-8 transition-all ${plan.accent
                                    ? "bg-black text-white border-black shadow-2xl shadow-black/20 scale-[1.02]"
                                    : "bg-white text-black border-black/[0.08] hover:shadow-xl hover:shadow-black/[0.05]"
                                }`}
                        >
                            {plan.badge && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF4D00] text-white text-[11px] font-bold tracking-widest uppercase px-4 py-1 rounded-full">
                                    {plan.badge}
                                </span>
                            )}

                            <div className="mb-6">
                                <h3 className={`text-xl font-bold tracking-tight mb-1 ${plan.accent ? "text-white" : "text-black"}`}>
                                    {plan.name}
                                </h3>
                                <p className={`text-sm ${plan.accent ? "text-white/50" : "text-black/50"}`}>
                                    {plan.description}
                                </p>
                            </div>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-[10px] font-bold tracking-widest uppercase mr-1 opacity-50">R$</span>
                                <span className={`text-5xl font-bold tracking-tight ${plan.accent ? "text-white" : "text-black"}`}>
                                    {plan.price}
                                </span>
                                <span className={`text-sm ${plan.accent ? "text-white/40" : "text-black/40"}`}>
                                    {plan.period}
                                </span>
                            </div>

                            <Link
                                href="/login"
                                className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${plan.accent
                                        ? "bg-[#FF4D00] text-white hover:bg-[#FF6600] shadow-lg shadow-[#FF4D00]/20"
                                        : "bg-black text-white hover:bg-black/90"
                                    }`}
                            >
                                {plan.cta} →
                            </Link>

                            <div className="mt-8 space-y-3">
                                {plan.features.map((f, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        {f.included ? (
                                            <Check className={`w-4 h-4 flex-shrink-0 ${plan.accent ? "text-[#FF4D00]" : "text-emerald-500"}`} />
                                        ) : (
                                            <X className={`w-4 h-4 flex-shrink-0 ${plan.accent ? "text-white/20" : "text-black/15"}`} />
                                        )}
                                        <span className={`text-sm ${f.included ? (plan.accent ? "text-white/70" : "text-black/70") : (plan.accent ? "text-white/20" : "text-black/25")}`}>
                                            {f.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Guarantees */}
            <section className="mb-20">
                <div className="grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: Shield, title: "30 Dias Grátis", desc: "Teste sem compromisso. Sem cartão de crédito necessário." },
                        { icon: Zap, title: "Setup em 5 Minutos", desc: "Crie sua conta e envie sua primeira proposta imediatamente." },
                        { icon: Crown, title: "Cancele Quando Quiser", desc: "Sem contratos. Sem multas. Sem burocracia." },
                    ].map((g, i) => (
                        <div key={i} className="p-6 bg-white border border-black/[0.06] rounded-2xl text-center">
                            <div className="w-12 h-12 rounded-xl bg-black/[0.04] flex items-center justify-center mx-auto mb-4">
                                <g.icon className="w-5 h-5 text-black/50" />
                            </div>
                            <h3 className="font-bold text-sm mb-1">{g.title}</h3>
                            <p className="text-xs text-black/50">{g.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section className="mb-20">
                <h2 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-6 font-mono text-center">
                    Perguntas Frequentes
                </h2>
                <div className="max-w-2xl mx-auto space-y-4">
                    {[
                        { q: "Posso mudar de plano a qualquer momento?", a: "Sim. Upgrade e downgrade são instantâneos e o valor é ajustado proporcionalmente." },
                        { q: "O teste gratuito tem alguma limitação?", a: "Não. Durante os 30 dias, você tem acesso completo ao plano escolhido." },
                        { q: "Existe um plano para equipes grandes?", a: "O plano Elite suporta usuários ilimitados. Para necessidades especiais, fale com nosso time." },
                        { q: "Como funciona o pagamento?", a: "Cobrança mensal via cartão de crédito ou boleto. Emitimos nota fiscal automaticamente." },
                    ].map((faq, i) => (
                        <div key={i} className="p-5 bg-white border border-black/[0.06] rounded-2xl">
                            <h3 className="font-bold text-sm mb-1">{faq.q}</h3>
                            <p className="text-sm text-black/50">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
