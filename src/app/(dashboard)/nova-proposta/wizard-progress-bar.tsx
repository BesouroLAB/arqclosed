"use client"

import { motion } from "framer-motion"

interface WizardProgressBarProps {
    steps: { label: string; key: string }[]
    currentStep: number
    onStepClick: (i: number) => void
}

export default function WizardProgressBar({ steps, currentStep, onStepClick }: WizardProgressBarProps) {
    return (
        <div className="bg-white rounded-2xl border border-black/[0.06] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between relative">
                {/* Connecting line */}
                <div className="absolute top-4 left-0 right-0 h-[2px] bg-black/[0.06] mx-8" />
                <motion.div
                    className="absolute top-4 left-0 h-[2px] bg-[#FF4D00] mx-8"
                    initial={false}
                    animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ maxWidth: "calc(100% - 64px)" }}
                />

                {steps.map((s, i) => {
                    const isActive = i === currentStep
                    const isDone = i < currentStep

                    return (
                        <button
                            key={s.key}
                            onClick={() => onStepClick(i)}
                            className="flex flex-col items-center gap-2 relative z-10 group"
                        >
                            <motion.div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${isActive
                                        ? "bg-[#FF4D00] text-white shadow-lg shadow-[#FF4D00]/20"
                                        : isDone
                                            ? "bg-black text-white"
                                            : "bg-white border-2 border-black/10 text-black/30 group-hover:border-black/20"
                                    }`}
                                animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {isDone ? "✓" : i + 1}
                            </motion.div>
                            <span
                                className={`text-xs font-bold tracking-tight transition-colors ${isActive
                                        ? "text-[#FF4D00]"
                                        : isDone
                                            ? "text-black"
                                            : "text-black/30"
                                    }`}
                            >
                                {s.label}
                            </span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
