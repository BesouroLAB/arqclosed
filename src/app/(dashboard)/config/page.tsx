"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FolderContainer } from "@/components/ui/folder-container"
import {
    User,
    Palette,
    Globe,
    MessageCircle,
    Mail,
    CreditCard,
    ChevronRight,
    Camera,
    Check,
    Sparkles,
    Shield,
    Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const integrations = [
    { name: "WhatsApp Business", desc: "Enviar propostas direto pelo WhatsApp", icon: MessageCircle, connected: true, color: "bg-emerald-500" },
    { name: "Email SMTP", desc: "Notificações e follow-ups automáticos", icon: Mail, connected: true, color: "bg-blue-500" },
    { name: "Pix Gateway", desc: "Recebimento instantâneo via Pix", icon: CreditCard, connected: false, color: "bg-[#FF4D00]" },
    { name: "Domínio Próprio", desc: "propostas.seuestudio.com.br", icon: Globe, connected: false, color: "bg-black" },
]

const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function ConfigPage() {
    const [mounted, setMounted] = useState(false)
    const [isScraping, setIsScraping] = useState(false)
    const [siteUrl, setSiteUrl] = useState("")

    // Controlled form state
    const [profile, setProfile] = useState({
        name: "Tiago Fernandes",
        email: "tiago@arqclose.com",
        bio: "Arquiteto Premium · Studio TC Arquitetura",
        logoUrl: ""
    })

    useEffect(() => { setMounted(true) }, [])

    const handleScrape = async () => {
        if (!siteUrl) return
        setIsScraping(true)
        try {
            const res = await fetch("/api/office/scrape", {
                method: "POST",
                body: JSON.stringify({ url: siteUrl }),
                headers: { "Content-Type": "application/json" }
            })
            const result = await res.json()
            if (result.success && result.data) {
                const { office_name, bio, logo_url } = result.data
                setProfile(prev => ({
                    ...prev,
                    name: office_name || prev.name,
                    bio: bio || prev.bio,
                    logoUrl: logo_url || prev.logoUrl
                }))
            }
        } catch (error) {
            console.error("Scrape error:", error)
        } finally {
            setIsScraping(false)
        }
    }

    if (!mounted) return null

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tracking-widest text-black/50 uppercase">
                            sistema / configurações.painel
                        </span>
                        <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                    </div>
                </div>
                <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-black">
                    Configurações
                </h1>
            </motion.div>

            {/* Magic Setup Scanner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <div className="bg-white border border-[#FF4D00]/20 rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(255,77,0,0.05)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF4D00]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-[#FF4D00]/10 transition-colors" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-[#FF4D00] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FF4D00]/30 mr-2">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold tracking-tight">Setup Mágico</h3>
                                <p className="text-xs text-black/40 font-mono uppercase tracking-widest mt-1">Sincronização Inteligente via IA</p>
                            </div>
                        </div>

                        <p className="text-sm text-black/60 mb-8 max-w-xl leading-relaxed">
                            Insira a URL do seu site ou portfólio. Nossa IA vasculha seu conteúdo, entende seu estilo, captura seu logo e preenche suas informações automaticamente.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1 relative">
                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
                                <input
                                    type="url"
                                    value={siteUrl}
                                    onChange={(e) => setSiteUrl(e.target.value)}
                                    placeholder="https://seu-studio.com.br"
                                    className="w-full bg-black/[0.03] border border-black/[0.08] rounded-2xl pl-11 pr-4 py-4 text-sm font-medium outline-none focus:border-[#FF4D00]/30 focus:ring-4 focus:ring-[#FF4D00]/10 transition-all"
                                />
                            </div>
                            <Button
                                onClick={handleScrape}
                                disabled={isScraping || !siteUrl}
                                className="rounded-2xl bg-black text-white px-8 h-[54px] font-bold text-sm tracking-tight hover:bg-[#FF4D00] transition-all flex items-center gap-2 group shadow-xl shadow-black/5 disabled:opacity-50 min-w-[180px]"
                            >
                                {isScraping ? (
                                    <>Lendo site... <Loader2 className="w-4 h-4 animate-spin" /></>
                                ) : (
                                    <>Escanear Site <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Profile section */}
            <FolderContainer title="perfil.identidade" path="ARQCLOSE > USER > PROFILE" containerClassName="!mb-0">
                <div className="p-8">
                    <div className="flex flex-col sm:flex-row items-start gap-8">
                        {/* Avatar */}
                        <div className="relative group">
                            {profile.logoUrl ? (
                                <img src={profile.logoUrl} alt="Logo" className="w-24 h-24 rounded-2xl object-cover shadow-xl border border-black/5" />
                            ) : (
                                <div className="w-24 h-24 rounded-2xl bg-black flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                                    {profile.name.substring(0, 2).toUpperCase()}
                                </div>
                            )}
                            <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-white text-black/50">
                                <Camera className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        {/* Form fields */}
                        <div className="flex-1 w-full space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-2 block">Nome / Studio</label>
                                    <input
                                        type="text"
                                        value={profile.name}
                                        onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                                        className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black outline-none focus:border-[#FF4D00]/30 focus:ring-2 focus:ring-[#FF4D00]/10 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-2 block">Email</label>
                                    <input
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                                        className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black outline-none focus:border-[#FF4D00]/30 focus:ring-2 focus:ring-[#FF4D00]/10 transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-2 block">Bio / Filosofia</label>
                                <textarea
                                    value={profile.bio}
                                    onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                                    className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black outline-none focus:border-[#FF4D00]/30 focus:ring-2 focus:ring-[#FF4D00]/10 transition-all min-h-[80px]"
                                />
                            </div>
                            <div className="flex justify-end pt-2">
                                <Button className="rounded-full bg-black text-white px-8 h-10 font-bold text-xs tracking-wide hover:opacity-80 transition-opacity">
                                    Salvar Perfil
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </FolderContainer>

            {/* Branding section */}
            <FolderContainer title="marca.identidade.visual" path="ARQCLOSE > BRAND > CUSTOM" containerClassName="!mb-0">
                <div className="p-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                        {/* Logo upload */}
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3 block">Logo do Studio</label>
                            <div className="border-2 border-dashed border-black/15 rounded-2xl h-32 flex flex-col items-center justify-center hover:border-[#FF4D00]/30 hover:bg-[#FF4D00]/[0.01] transition-all cursor-pointer group">
                                <Palette className="w-6 h-6 text-black/25 group-hover:text-[#FF4D00] transition-colors mb-2" />
                                <p className="text-xs font-bold text-black/40 group-hover:text-black/60 transition-colors">
                                    Arraste ou clique para upload
                                </p>
                                <p className="text-[11px] font-mono text-black/30 mt-1">SVG, PNG · Max 2MB</p>
                            </div>
                        </div>

                        {/* Color palette */}
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3 block">Cor Primária</label>
                            <div className="flex items-center gap-3 mb-6">
                                {["#FF4D00", "#121212", "#2563EB", "#059669", "#0D9488", "#DC2626"].map((color) => (
                                    <button
                                        key={color}
                                        className={`w-10 h-10 rounded-xl border-2 transition-all hover:scale-110 ${color === "#FF4D00" ? "border-black shadow-lg scale-110" : "border-transparent"
                                            }`}
                                        style={{ backgroundColor: color }}
                                    >
                                        {color === "#FF4D00" && <Check className="w-4 h-4 text-white mx-auto" />}
                                    </button>
                                ))}
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-black/50 mb-2 block">Domínio Personalizado</label>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-black/40 font-mono">https://</span>
                                    <input
                                        type="text"
                                        defaultValue="propostas.tcarquitetura.com.br"
                                        className="flex-1 bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-black outline-none focus:border-[#FF4D00]/30 focus:ring-2 focus:ring-[#FF4D00]/10 transition-all font-mono"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </FolderContainer>

            {/* Integrations */}
            <FolderContainer title="integrações.ativas" path="ARQCLOSE > CONNECT > API" containerClassName="!mb-0">
                <motion.div variants={stagger} initial="hidden" animate="show" className="divide-y divide-black/[0.06]">
                    {integrations.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            className="flex items-center gap-5 px-6 py-5 hover:bg-black/[0.01] transition-colors group"
                        >
                            <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center shadow-lg`}>
                                <item.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold tracking-tight">{item.name}</h4>
                                <p className="text-xs text-black/50 font-medium mt-0.5">{item.desc}</p>
                            </div>
                            {/* Toggle */}
                            <button
                                className={`w-11 h-6 rounded-full transition-all relative ${item.connected ? "bg-[#FF4D00]" : "bg-black/15"
                                    }`}
                            >
                                <div
                                    className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 transition-all ${item.connected ? "right-0.5" : "left-0.5"
                                        }`}
                                />
                            </button>
                        </motion.div>
                    ))}
                </motion.div>
            </FolderContainer>

            {/* Current plan */}
            <FolderContainer title="plano.assinatura" path="ARQCLOSE > BILLING > PLAN" containerClassName="!mb-0">
                <div className="p-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center shadow-xl">
                                <Sparkles className="w-6 h-6 text-[#FF4D00]" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-lg tracking-tight">Profissional</h3>
                                    <span className="px-2.5 py-0.5 bg-[#FF4D00]/10 text-[#FF4D00] text-[11px] font-bold rounded-full uppercase tracking-widest">
                                        ativo
                                    </span>
                                </div>
                                <p className="text-xs text-black/50 font-medium">
                                    Propostas ilimitadas · Advanced Analytics · Marca personalizada
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-2xl tracking-tight">
                                R$ 149<span className="text-sm text-black/50 font-medium">/mês</span>
                            </div>
                            <p className="text-xs font-mono text-black/40 mt-1">Próxima cobrança: 15 Mar</p>
                        </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-black/[0.06] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-black/30" />
                            <span className="text-xs font-mono text-black/40 uppercase tracking-widest">ssl ativo · dados criptografados</span>
                        </div>
                        <button className="flex items-center gap-1 text-xs font-bold text-black/50 hover:text-[#FF4D00] transition-colors uppercase tracking-wider">
                            Gerenciar plano
                            <ChevronRight className="w-3 h-3" />
                        </button>
                    </div>
                </div>
            </FolderContainer>

            <div className="h-10" />
        </div>
    )
}
