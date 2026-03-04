"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ThemeProvider, useTheme } from "@/components/admin/theme-provider"
import {
    ShieldCheck, // Keep ShieldCheck for now, as it's in the original adminNavItems, though the new logo uses Zap
    Activity,
    Database,
    Users,
    Terminal,
    Settings,
    ChevronLeft,
    ChevronRight,
    DollarSign,
    Cpu,
    BarChart3,
    ArrowLeft,
    Zap, // Added for new logo
    Moon, // Added for theme toggle
    Sun // Added for theme toggle
} from "lucide-react"

const adminNavItems = [
    { icon: Activity, label: "Visão Geral", href: "/admin" },
    { icon: DollarSign, label: "Faturamento", href: "/admin/billing" },
    { icon: Users, label: "Usuários", href: "/admin/users" },
    { icon: Cpu, label: "Modelos IA", href: "/admin/models" },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
    { icon: Settings, label: "Configurações", href: "/admin/settings" },
]

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    return (
        <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl border border-white/[0.06] dark:border-[#FF4D00]/[0.12] flex items-center justify-center hover:bg-white/[0.03] dark:hover:bg-[#FF4D00]/[0.06] transition-colors relative group"
            title={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
        >
            <AnimatePresence mode="wait">
                {theme === "dark" ? (
                    <motion.div
                        key="sun"
                        initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Sun className="w-4 h-4 text-amber-400" />
                    </motion.div>
                ) : (
                    <motion.div
                        key="moon"
                        initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Moon className="w-4 h-4 text-indigo-400" />
                    </motion.div>
                )}
            </AnimatePresence>
        </button>
    )
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [collapsed, setCollapsed] = useState(false)
    const pathname = usePathname()

    return (
        <ThemeProvider>
            <AdminLayoutContent collapsed={collapsed} setCollapsed={setCollapsed} pathname={pathname}>
                {children}
            </AdminLayoutContent>
        </ThemeProvider>
    )
}

function AdminLayoutContent({
    children,
    collapsed,
    setCollapsed,
    pathname
}: {
    children: React.ReactNode,
    collapsed: boolean,
    setCollapsed: (v: boolean) => void,
    pathname: string
}) {
    return (
        <div className="min-h-screen bg-white dark:bg-[#0C0603] text-black dark:text-white font-sans flex overflow-x-hidden transition-colors duration-500">
            {/* Sidebar */}
            <motion.aside
                className="fixed top-0 left-0 h-full z-50 hidden lg:flex flex-col bg-[#FDFCFB] dark:bg-[#110704] border-r border-black/[0.04] dark:border-[#FF4D00]/[0.08] transition-all duration-500"
                animate={{ width: collapsed ? 80 : 260 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* Logo area */}
                <div className="h-20 flex items-center px-6 border-b border-black/[0.04] dark:border-[#FF4D00]/[0.06]">
                    <Link href="/admin" className="flex items-center gap-3 overflow-hidden">
                        <div className="w-10 h-10 rounded-xl bg-[#FF4D00] flex items-center justify-center shadow-[0_0_20px_rgba(255,77,0,0.3)] shrink-0">
                            <Zap className="w-5 h-5 text-white fill-white" />
                        </div>
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="overflow-hidden whitespace-nowrap"
                                >
                                    <p className="text-base font-bold tracking-tight leading-none">ArqClose</p>
                                    <p className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#FF4D00] uppercase mt-0.5">
                                        painel admin
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>

                {/* Status indicator */}
                {!collapsed && (
                    <div className="px-5 pt-6 pb-2">
                        <div className="px-3 py-2 bg-black/[0.02] dark:bg-[#FF4D00]/[0.05] rounded-lg border border-black/[0.04] dark:border-[#FF4D00]/[0.1]">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                                <span className="text-xs font-bold tracking-[0.15em] text-black/40 dark:text-[#FF4D00]/60 uppercase font-mono">
                                    sistemas operacionais
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Nav items */}
                <nav className="flex-1 px-3 pt-4 space-y-1 overflow-y-auto">
                    {adminNavItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                    ? "bg-[#FF4D00] text-white shadow-lg shadow-[#FF4D00]/25"
                                    : "text-black/50 dark:text-white/40 hover:bg-black/[0.04] dark:hover:bg-[#FF4D00]/[0.08] hover:text-black dark:hover:text-[#FF4D00]"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 shrink-0 ${isActive ? "text-white" : "text-black/40 dark:text-white/30 group-hover:text-black dark:group-hover:text-[#FF4D00]"}`} />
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

                {/* Bottom area */}
                <div className="px-3 pb-6 space-y-2">
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-black/40 dark:text-white/30 hover:bg-black/[0.04] dark:hover:bg-[#FF4D00]/[0.08] hover:text-black dark:hover:text-[#FF4D00] transition-all w-full group"
                    >
                        <ArrowLeft className="w-5 h-5 shrink-0" />
                        {!collapsed && (
                            <span className="text-sm font-bold tracking-tight">Voltar ao Dashboard</span>
                        )}
                    </Link>

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-black/40 dark:text-white/30 hover:bg-black/[0.04] dark:hover:bg-[#FF4D00]/[0.08] hover:text-black dark:hover:text-[#FF4D00] transition-all w-full"
                    >
                        {collapsed ? (
                            <ChevronRight className="w-5 h-5 shrink-0" />
                        ) : (
                            <>
                                <ChevronLeft className="w-5 h-5 shrink-0" />
                                <span className="text-sm font-bold tracking-tight">Recolher</span>
                            </>
                        )}
                    </button>

                    <div className={`p-4 bg-black/[0.02] dark:bg-[#FF4D00]/[0.05] border border-black/[0.04] dark:border-[#FF4D00]/[0.1] rounded-2xl flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
                        <div className="w-10 h-10 rounded-full bg-[#FF4D00] flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-[0_0_15px_rgba(255,77,0,0.3)]">
                            TC
                        </div>
                        {!collapsed && (
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-bold tracking-tight truncate">Tiago Fernandes</p>
                                <p className="text-xs text-black/40 dark:text-[#FF4D00]/60 font-mono tracking-widest uppercase truncate">
                                    super admin
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </motion.aside>

            {/* Content area */}
            <div className={`flex-1 min-w-0 overflow-x-hidden transition-all duration-500 ${collapsed ? "lg:ml-20" : "lg:ml-[260px]"}`}>
                {/* Top bar */}
                <header className="sticky top-0 z-30 bg-[#FDFCFB]/80 dark:bg-[#0C0603]/80 backdrop-blur-xl border-b border-black/[0.04] dark:border-[#FF4D00]/[0.08] h-14 flex items-center px-4 lg:px-6 justify-between supports-[backdrop-filter]:bg-[#FDFCFB]/60 dark:supports-[backdrop-filter]:bg-[#0C0603]/60">
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold tracking-[0.2em] text-black/30 dark:text-[#FF4D00]/50 uppercase">
                            {pathname.replace("/admin", "nucleo_admin").replace("/", " / ") || "nucleo_admin"}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse shadow-[0_0_6px_rgba(255,77,0,0.6)]" />
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <span className="text-xs font-mono text-black/30 dark:text-[#FF4D00]/40 tracking-widest uppercase">
                            v1.0 · sa-east-1
                        </span>
                    </div>
                </header>

                <main className="p-6 lg:p-8 pb-32 lg:pb-8">
                    {children}
                </main>
            </div>

            {/* Mobile Sticky Footer Nav */}
            <div className="lg:hidden fixed bottom-6 left-0 w-full z-[110] px-4">
                <div className="bg-white/80 dark:bg-[#110704]/80 backdrop-blur-2xl border border-black/[0.08] dark:border-[#FF4D00]/[0.15] rounded-[2rem] p-1.5 flex items-center justify-between shadow-[0_20px_50px_rgba(255,77,0,0.15)] supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-[#110704]/60">
                    <div className="flex items-center gap-1">
                        <Link
                            href="/admin"
                            className={`p-3 rounded-full transition-all ${pathname === "/admin" ? "bg-[#FF4D00] text-white shadow-md shadow-[#FF4D00]/20" : "text-black/50 dark:text-white/40 hover:bg-[#FF4D00]/10"}`}
                        >
                            <Activity className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/admin/logs"
                            className={`p-3 rounded-full transition-all ${pathname === "/admin/logs" ? "bg-[#FF4D00] text-white shadow-md shadow-[#FF4D00]/20" : "text-black/50 dark:text-white/40 hover:bg-[#FF4D00]/10"}`}
                        >
                            <Terminal className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/admin/users"
                            className={`p-3 rounded-full transition-all ${pathname === "/admin/users" ? "bg-[#FF4D00] text-white shadow-md shadow-[#FF4D00]/20" : "text-black/50 dark:text-white/40 hover:bg-[#FF4D00]/10"}`}
                        >
                            <Users className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/admin/database"
                            className={`p-3 rounded-full transition-all ${pathname === "/admin/database" ? "bg-[#FF4D00] text-white shadow-md shadow-[#FF4D00]/20" : "text-black/50 dark:text-white/40 hover:bg-[#FF4D00]/10"}`}
                        >
                            <Database className="w-5 h-5" />
                        </Link>
                    </div>
                    <Link
                        href="/dashboard"
                        className="bg-black dark:bg-[#FF4D00] text-white px-5 py-3 rounded-full text-sm font-bold tracking-wide shadow-[0_8px_20px_rgba(255,77,0,0.25)] flex items-center gap-2 hover:scale-105 transition-transform"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Dashboard
                    </Link>
                </div>
            </div>
        </div>
    )
}

