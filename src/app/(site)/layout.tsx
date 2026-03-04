"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Menu, X, ArrowRight, Home, Newspaper, CreditCard } from "lucide-react"

const navLinks = [
    { href: "/", label: "Início" },
    { href: "/blog", label: "Blog" },
    { href: "/precos", label: "Preços" },
    { href: "/sobre", label: "Sobre" },
    { href: "/contato", label: "Contato" },
]

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(false)
    }, [pathname])

    const isHomeOrBlog = pathname === "/" || pathname.startsWith("/blog")

    return (
        <div suppressHydrationWarning className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-black selection:text-white">
            {/* Navbar */}
            <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? "py-3 bg-white/80 backdrop-blur-xl border-b border-black/[0.06] shadow-sm" : "py-5 bg-transparent"}`}>
                <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center group-hover:bg-[#FF4D00] transition-colors">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-black">
                            ArqClosed<span className="w-1 h-1 rounded-full bg-[#FF4D00] inline-block mb-2 ml-0.5" />
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${isActive
                                        ? "bg-black text-white"
                                        : "text-black/50 hover:text-black hover:bg-black/[0.04]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            )
                        })}
                    </div>

                    {/* CTA + Mobile toggle */}
                    <div className="flex items-center gap-6">
                        <Link
                            href="/login"
                            className="text-sm font-bold tracking-tight text-black/50 hover:text-black transition-colors hidden sm:block"
                        >
                            Entrar
                        </Link>
                        <Link
                            href="/login"
                            className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-full text-xs font-bold tracking-wide hover:bg-[#FF4D00] transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10"
                        >
                            Teste Grátis 30 Dias
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden w-10 h-10 rounded-xl bg-black/[0.04] flex items-center justify-center"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-black/[0.06] overflow-hidden"
                        >
                            <div className="max-w-6xl mx-auto px-6 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="block px-4 py-3 rounded-xl text-sm font-bold text-black/70 hover:bg-black/[0.04] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <Link
                                    href="/login"
                                    className="block px-4 py-3 bg-black text-white rounded-xl text-sm font-bold text-center mt-2"
                                >
                                    Teste Grátis 30 Dias →
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Content */}
            <main className={`pt-24 ${isHomeOrBlog ? "pb-32 md:pb-0" : ""}`}>
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-black text-white mt-32">
                <div className="max-w-6xl mx-auto px-6 py-20">
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        {/* Brand */}
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-lg font-bold tracking-tight">
                                    ArqClosed<span className="w-1 h-1 rounded-full bg-[#FF4D00] inline-block mb-2 ml-0.5" />
                                </span>
                            </div>
                            <p className="text-sm text-white/40 leading-relaxed">
                                A arquitetura do fechamento. Propostas interativas que convertem clientes em projetos.
                            </p>
                        </div>

                        {/* Product */}
                        <div>
                            <h4 className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mb-4">Produto</h4>
                            <div className="space-y-2.5">
                                <Link href="/precos" className="block text-sm text-white/60 hover:text-white transition-colors">Preços</Link>
                                <Link href="/blog/proposta-interativa-vs-pdf" className="block text-sm text-white/60 hover:text-white transition-colors">Proposta Interativa</Link>
                                <Link href="/blog/ferramentas-digitais-arquitetos-2025" className="block text-sm text-white/60 hover:text-white transition-colors">Tecnologia & IA</Link>
                                <Link href="/login" className="block text-sm text-white/60 hover:text-white transition-colors">Entrar</Link>
                            </div>
                        </div>

                        {/* Resources */}
                        <div>
                            <h4 className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mb-4">Recursos</h4>
                            <div className="space-y-2.5">
                                <Link href="/blog" className="block text-sm text-white/60 hover:text-white transition-colors">Blog</Link>
                                <Link href="/blog/guia-completo-propostas-arquitetura" className="block text-sm text-white/60 hover:text-white transition-colors">Guia de Propostas</Link>
                                <Link href="/blog/marketing-digital-arquitetos-guia" className="block text-sm text-white/60 hover:text-white transition-colors">Marketing para Arquitetos</Link>
                                <Link href="/sobre" className="block text-sm text-white/60 hover:text-white transition-colors">Sobre Nós</Link>
                            </div>
                        </div>

                        {/* Legal */}
                        <div>
                            <h4 className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mb-4">Legal</h4>
                            <div className="space-y-2.5">
                                <Link href="/termos" className="block text-sm text-white/60 hover:text-white transition-colors">Termos de Uso</Link>
                                <Link href="/privacidade" className="block text-sm text-white/60 hover:text-white transition-colors">Privacidade</Link>
                                <Link href="/contato" className="block text-sm text-white/60 hover:text-white transition-colors">Contato</Link>
                            </div>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p suppressHydrationWarning className="text-xs text-white/30 font-mono tracking-wider">
                            © {new Date().getFullYear()} ArqClosed. Todos os direitos reservados.
                        </p>
                        <p className="text-[10px] text-white/20 font-mono tracking-widest uppercase">
                            Bauhaus-Grid Protocol v2.5
                        </p>
                    </div>
                </div>
            </footer>
            {/* Mobile Sticky Nav */}
            <AnimatePresence>
                {isHomeOrBlog && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="md:hidden fixed bottom-6 left-0 w-full z-[110] px-6"
                    >
                        <div className="bg-white/90 backdrop-blur-2xl border border-black/5 rounded-[2.5rem] p-2 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                            <div className="flex items-center gap-1 pl-2">
                                <Link
                                    href="/"
                                    className={`p-3 rounded-full transition-colors ${pathname === "/" ? "bg-black text-white" : "text-black/40 hover:text-black hover:bg-black/5"}`}
                                >
                                    <Home className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/blog"
                                    className={`p-3 rounded-full transition-colors ${pathname.startsWith("/blog") ? "bg-black text-white" : "text-black/40 hover:text-black hover:bg-black/5"}`}
                                >
                                    <Newspaper className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/precos"
                                    className={`p-3 rounded-full transition-colors ${pathname === "/precos" ? "bg-black text-white" : "text-black/40 hover:text-black hover:bg-black/5"}`}
                                >
                                    <CreditCard className="w-5 h-5" />
                                </Link>
                            </div>
                            <Link
                                href="/login"
                                className="bg-[#FF4D00] text-white px-6 py-3.5 rounded-full text-sm font-bold tracking-wide shadow-lg shadow-[#FF4D00]/20 flex items-center gap-2"
                            >
                                Teste Grátis
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
