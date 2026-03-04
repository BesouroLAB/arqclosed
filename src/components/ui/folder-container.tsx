"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface FolderContainerProps {
    children: React.ReactNode
    title: string
    path?: string
    stickyOffset?: number
    containerClassName?: string
    delay?: number
}

export const FolderContainer = ({
    children,
    title,
    path,
    stickyOffset,
    containerClassName,
    delay = 0,
}: FolderContainerProps) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        animate={{
            y: [0, -4, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay * 2
            }
        }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        className={`border-t-[1.5px] border-x-[1.5px] border-b-[3px] border-black rounded-[2.5rem] overflow-hidden bg-white shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)] hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.15)] transition-all duration-700 mb-20 group relative ${stickyOffset !== undefined ? "sticky" : ""} ${containerClassName || ""}`}
        style={stickyOffset !== undefined ? { top: `${stickyOffset}px` } : {}}
    >
        <div className="bg-[#FAFAFA] text-black px-8 py-4 flex items-center justify-between border-b-[1px] border-black/[0.15] relative overflow-hidden">
            {/* Scanning Light Effect */}
            <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
                className="absolute inset-0 w-1/4 h-full bg-gradient-to-r from-transparent via-black/[0.03] to-transparent skew-x-12 pointer-events-none"
            />

            <div className="flex items-center gap-4 relative z-10">
                <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-black/20 cursor-pointer hover:bg-[#FF5F57] transition-colors" />
                    <div className="w-2 h-2 rounded-full bg-black/20 cursor-pointer hover:bg-[#FEBC2E] transition-colors" />
                    <div className="w-2 h-2 rounded-full bg-black/20 cursor-pointer hover:bg-[#28C840] transition-colors" />
                </div>
                <div className="h-3 w-[1px] bg-black/15 mx-2" />
                <span className="text-xs font-bold tracking-[0.15em] text-black/60 uppercase font-mono group-hover:text-black transition-colors duration-500">
                    {title}
                </span>
            </div>
            {path && (
                <div className="flex items-center gap-2 relative z-10">
                    <motion.div
                        animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-black/20"
                    />
                    <span className="text-[11px] font-bold tracking-widest text-black/45 uppercase font-mono group-hover:text-black/60 transition-colors duration-500">
                        {path}
                    </span>
                </div>
            )}
        </div>
        <div className="relative">{children}</div>
    </motion.div>
)
