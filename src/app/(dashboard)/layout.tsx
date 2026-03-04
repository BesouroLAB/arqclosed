"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
    LayoutDashboard,
    Zap,
    BarChart3,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Bell,
    Search,
    FilePlus2,
    ShieldCheck,
    Sparkles,
    Home,
    ArrowRight,
} from "lucide-react"

const navItems = [
    { icon: LayoutDashboard, label: "Início", href: "/dashboard" },
    { icon: Zap, label: "Propostas", href: "/propostas" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
    { icon: Settings, label: "Configurações", href: "/config" },
    { icon: ShieldCheck, label: "Admin", href: "/admin" },
]

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [collapsed, setCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [userName, setUserName] = useState("")
    const [userEmail, setUserEmail] = useState("")
    const pathname = usePathname()
    const router = useRouter()

    useEffect(() => {
        supabase.auth.getUser().then(({ data: { user } }) => {
            if (user) {
                setUserEmail(user.email || "")
                setUserName(user.user_metadata?.full_name || user.email?.split("@")[0] || "Usuário")
            }
        })
    }, [])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push("/login")
    }

    return (
        <div className="min-h-screen bg-[#FDFDFD] text-black font-sans flex overflow-x-hidden">
            {/* Mobile overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                className={`fixed top-0 left-0 h-full z-50 hidden lg:flex flex-col bg-white/80 backdrop-blur-2xl border-r border-black/[0.06] shadow-[4px_0_24px_rgba(0,0,0,0.03)] transition-all duration-500 ${mobileOpen ? "flex" : ""
                    }`}
                animate={{ width: collapsed ? 80 : 260 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* Logo */}
                <div className="h-20 flex items-center px-6 border-b border-black/[0.04]">
                    <Link href="/" className="flex items-center gap-2 overflow-hidden">
                        <div className="font-sans font-bold text-xl tracking-tight text-black flex items-center gap-1 shrink-0">
                            A<span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] mt-1" />
                        </div>
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.span
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="font-sans font-bold text-xl tracking-tight text-black overflow-hidden whitespace-nowrap"
                                >
                                    rqClosed
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>

                {/* Version badge */}
                {!collapsed && (
                    <div className="px-6 pt-4 pb-2">
                        <div className="px-3 py-1.5 bg-black/[0.03] rounded-lg border border-black/[0.04] w-fit">
                            <span className="text-[11px] font-bold tracking-[0.15em] text-black/50 uppercase font-mono">
                                dashboard v0.1 · beta
                            </span>
                        </div>
                    </div>
                )}

                {/* Nav items */}
                <nav className="flex-1 px-3 pt-6 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        const linkClass = isActive
                            ? "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group bg-black text-white shadow-lg shadow-black/10"
                            : "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group text-black/60 hover:bg-black/[0.03] hover:text-black"
                        const iconClass = isActive
                            ? "w-[18px] h-[18px] shrink-0 text-white"
                            : "w-[18px] h-[18px] shrink-0 text-black/50 group-hover:text-black"
                        return (
                            <Link key={item.label} href={item.href} className={linkClass}>
                                <item.icon className={iconClass} />
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            className="text-sm font-bold tracking-tight overflow-hidden whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </Link>
                        )
                    })}
                </nav>

                {/* Nova Proposta CTA */}
                <div className="px-3 pt-2">
                    <Link
                        href="/nova-proposta"
                        className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${pathname === "/nova-proposta"
                            ? "bg-[#FF4D00] text-white shadow-lg shadow-[#FF4D00]/20"
                            : "bg-[#FF4D00]/[0.06] text-[#FF4D00] hover:bg-[#FF4D00]/10 border border-[#FF4D00]/10"
                            }`}
                    >
                        <FilePlus2 className={`w-[18px] h-[18px] shrink-0 ${pathname === "/nova-proposta" ? "text-white" : "text-[#FF4D00]"
                            }`} />
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.span
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="text-sm font-bold tracking-tight overflow-hidden whitespace-nowrap"
                                >
                                    Nova Proposta
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>

                {/* Upgrade CTA */}
                {!collapsed && (
                    <div className="px-3 pt-6">
                        <div className="p-4 rounded-2xl bg-black text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/20 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/30 transition-all duration-700" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-2">
                                    <Sparkles className="w-4 h-4 text-accent" />
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-accent/80">Premium Access</span>
                                </div>
                                <h4 className="text-sm font-bold tracking-tight mb-3">Teste Grátis por 30 Dias</h4>
                                <Link
                                    href="/precos"
                                    className="block w-full py-2 bg-white text-black text-center rounded-lg text-xs font-bold hover:bg-white/90 transition-colors"
                                >
                                    Fazer Upgrade
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom section */}
                <div className="px-3 pb-6 mt-auto space-y-2">
                    {/* Collapse toggle */}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="hidden lg:flex items-center gap-4 px-4 py-3 rounded-xl text-black/40 hover:bg-black/[0.03] hover:text-black transition-all w-full"
                    >
                        {collapsed ? (
                            <ChevronRight className="w-[18px] h-[18px] shrink-0" />
                        ) : (
                            <ChevronLeft className="w-[18px] h-[18px] shrink-0" />
                        )}
                        {!collapsed && (
                            <span className="text-sm font-bold tracking-tight">
                                Recolher
                            </span>
                        )}
                    </button>

                    {/* User area */}
                    <div
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-black/[0.02] border border-black/[0.04] ${collapsed ? "justify-center" : ""
                            }`}
                    >
                        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {userName ? userName.slice(0, 2).toUpperCase() : "??"}
                        </div>
                        {!collapsed && (
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-bold tracking-tight truncate">
                                    {userName || "Carregando..."}
                                </p>
                                <p className="text-xs text-black/50 font-mono tracking-wider truncate">
                                    {userEmail || ""}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500/60 hover:bg-red-50 hover:text-red-500 transition-all w-full"
                    >
                        <LogOut className="w-[18px] h-[18px] shrink-0" />
                        {!collapsed && (
                            <span className="text-sm font-bold tracking-tight">
                                Sair
                            </span>
                        )}
                    </button>
                </div>
            </motion.aside>

            {/* Main content area */}
            <div
                className={`flex-1 min-h-screen min-w-0 overflow-x-hidden transition-all duration-500 ${collapsed ? "lg:ml-20" : "lg:ml-[260px]"
                    }`}
            >
                {/* Top bar */}
                <header className="sticky top-0 z-30 bg-white/60 backdrop-blur-2xl border-b border-black/[0.04] h-16 flex items-center px-4 lg:px-6 gap-3 lg:gap-4">
                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center"
                    >
                        <LayoutDashboard className="w-4 h-4" />
                    </button>

                    {/* Search */}
                    <div className="flex-1 max-w-md">
                        <div className="flex items-center gap-3 bg-black/[0.02] border border-black/[0.04] rounded-xl px-4 py-2.5">
                            <Search className="w-4 h-4 text-black/40" />
                            <input
                                type="text"
                                placeholder="Buscar propostas, clientes..."
                                className="bg-transparent text-sm font-medium text-black placeholder:text-black/40 outline-none w-full tracking-tight"
                            />
                            <kbd className="hidden sm:flex text-xs font-mono text-black/40 border border-black/[0.08] rounded px-1.5 py-0.5">
                                ⌘K
                            </kbd>
                        </div>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center gap-3">
                        <button className="relative w-10 h-10 rounded-xl border border-black/[0.06] flex items-center justify-center hover:bg-black/[0.03] transition-colors">
                            <Bell className="w-4 h-4 text-black/60" />
                            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF4D00] rounded-full border-2 border-white flex items-center justify-center">
                                <span className="text-[9px] font-bold text-white">3</span>
                            </div>
                        </button>
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-black/[0.02] border border-black/[0.04] rounded-full">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#28C840] animate-pulse" />
                            <span className="text-xs font-bold tracking-widest text-black/50 uppercase font-mono">
                                online
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6 lg:p-10 pb-28 lg:pb-10">{children}</main>
            </div>

            {/* Mobile Sticky Footer Nav */}
            <div className="lg:hidden fixed bottom-6 left-0 w-full z-[110] px-4">
                <div className="bg-white/80 backdrop-blur-xl border border-black/[0.08] rounded-[2rem] p-1.5 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.15)] supports-[backdrop-filter]:bg-white/60">
                    <div className="flex items-center gap-1">
                        <Link
                            href="/dashboard"
                            className={`p-3 rounded-full transition-all ${pathname === "/dashboard" ? "bg-black text-white shadow-md shadow-black/10" : "text-black/50 hover:bg-black/5"}`}
                        >
                            <Home className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/propostas"
                            className={`p-3 rounded-full transition-all ${pathname === "/propostas" || pathname.startsWith("/propostas") ? "bg-black text-white shadow-md shadow-black/10" : "text-black/50 hover:bg-black/5"}`}
                        >
                            <Zap className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/analytics"
                            className={`p-3 rounded-full transition-all ${pathname === "/analytics" ? "bg-black text-white shadow-md shadow-black/10" : "text-black/50 hover:bg-black/5"}`}
                        >
                            <BarChart3 className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/config"
                            className={`p-3 rounded-full transition-all ${pathname === "/config" ? "bg-black text-white shadow-md shadow-black/10" : "text-black/50 hover:bg-black/5"}`}
                        >
                            <Settings className="w-5 h-5" />
                        </Link>
                    </div>
                    <Link
                        href="/nova-proposta"
                        className="bg-[#FF4D00] text-white px-5 py-3 rounded-full text-sm font-bold tracking-wide shadow-[0_8px_20px_rgba(255,77,0,0.25)] flex items-center gap-2 hover:scale-105 transition-transform"
                    >
                        <FilePlus2 className="w-4 h-4" />
                        Nova
                    </Link>
                </div>
            </div>
        </div>
    )
}
