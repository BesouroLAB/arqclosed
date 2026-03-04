"use client"

import React from "react"

export const AdminContainer = ({ title, children, action }: { title: string, children: React.ReactNode, action?: React.ReactNode }) => (
    <div className="border border-black/[0.06] dark:border-[#FF4D00]/[0.08] rounded-2xl bg-white dark:bg-[#110D09] overflow-hidden transition-colors">
        <div className="border-b border-black/[0.06] dark:border-[#FF4D00]/[0.06] px-5 py-4 bg-black/[0.01] dark:bg-[#FF4D00]/[0.03] flex items-center justify-between">
            <span className="text-sm font-mono font-bold tracking-widest text-black/40 dark:text-[#FF4D00]/60 uppercase">{title}</span>
            {action}
        </div>
        <div className="p-5">
            {children}
        </div>
    </div>
)

export const AdminHeader = ({ system, title }: { system: string, title: string }) => (
    <div>
        <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-sm font-bold tracking-[0.15em] text-black/30 dark:text-[#FF4D00]/50 uppercase">
                {system}
            </span>
            <div className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse shadow-[0_0_8px_rgba(255,77,0,0.4)]" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white italic font-serif">
            {title}
        </h1>
    </div>
)

export const StatusBadge = ({ status }: { status: "success" | "error" | "active" | "inactive" | "warning" }) => {
    const colors = {
        success: "bg-emerald-500",
        error: "bg-red-500",
        active: "bg-emerald-500",
        inactive: "bg-black/10 dark:bg-white/20",
        warning: "bg-[#FF4D00]",
    }
    const labels = {
        success: "sucesso",
        error: "erro",
        active: "ativo",
        inactive: "inativo",
        warning: "atenção",
    }
    return (
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${colors[status]}`} />
            <span className="text-xs font-bold uppercase tracking-widest text-black/30 dark:text-white/50">{labels[status]}</span>
        </div>
    )
}

export const MetricCard = ({ label, value, sub, color = "text-black dark:text-white", icon: Icon, delay = 0 }: {
    label: string, value: string | number, sub?: string, color?: string, icon?: React.ElementType, delay?: number
}) => {
    const { motion } = require("framer-motion")
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="p-6 bg-white dark:bg-[#110D09] border border-black/[0.06] dark:border-[#FF4D00]/[0.08] rounded-2xl transition-colors"
        >
            <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold tracking-widest text-black/30 dark:text-[#FF4D00]/50 uppercase font-mono">{label}</span>
                {Icon && <Icon className={`w-5 h-5 ${color} opacity-40`} />}
            </div>
            <p className={`text-3xl font-bold tracking-tight ${color}`}>{value}</p>
            {sub && <p className="text-xs font-mono text-black/20 dark:text-white/30 mt-1.5 uppercase tracking-wider">{sub}</p>}
        </motion.div>
    )
}
