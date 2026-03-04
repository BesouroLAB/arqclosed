"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useMotionValue, useSpring, motion } from "framer-motion"

interface NumberCounterProps {
    value: number
    duration?: number
    delay?: number
    prefix?: string
    suffix?: string
    decimals?: number
    className?: string
    locale?: string
}

/**
 * NumberCounter — Animação que conta de 0 ao valor final.
 * 
 * Usa useSpring do Framer Motion para interpolação orgânica.
 * Só dispara quando o elemento entra no viewport (useInView).
 * 
 * Exemplos:
 *   <NumberCounter value={42} suffix="%" />
 *   <NumberCounter value={28500} prefix="R$ " locale="pt-BR" />
 *   <NumberCounter value={6.7} suffix="min" decimals={1} />
 */
export function NumberCounter({
    value,
    duration = 1.5,
    delay = 0,
    prefix = "",
    suffix = "",
    decimals = 0,
    className = "",
    locale = "pt-BR",
}: NumberCounterProps) {
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
    const [displayValue, setDisplayValue] = useState("0")

    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, {
        stiffness: 60,
        damping: 20,
        duration: duration,
    })

    useEffect(() => {
        if (isInView) {
            const timeout = setTimeout(() => {
                motionValue.set(value)
            }, delay * 1000)
            return () => clearTimeout(timeout)
        }
    }, [isInView, value, motionValue, delay])

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            if (decimals > 0) {
                setDisplayValue(latest.toFixed(decimals))
            } else {
                const rounded = Math.round(latest)
                setDisplayValue(rounded.toLocaleString(locale))
            }
        })
        return unsubscribe
    }, [springValue, decimals, locale])

    return (
        <motion.span
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay }}
        >
            {prefix}{displayValue}{suffix}
        </motion.span>
    )
}

/**
 * NumberCounterInline — Versão simples para textos inline 
 * onde o valor já vem formatado (ex: "6m 42s", "R$ 28.500").
 * Anima apenas o número dentro da string.
 */
export function AnimatedValue({
    value,
    duration = 1.2,
    delay = 0,
    className = "",
}: {
    value: number
    duration?: number
    delay?: number
    className?: string
}) {
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
    const [displayValue, setDisplayValue] = useState(0)

    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, {
        stiffness: 80,
        damping: 25,
        duration,
    })

    useEffect(() => {
        if (isInView) {
            const timeout = setTimeout(() => {
                motionValue.set(value)
            }, delay * 1000)
            return () => clearTimeout(timeout)
        }
    }, [isInView, value, motionValue, delay])

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            setDisplayValue(Math.round(latest))
        })
        return unsubscribe
    }, [springValue])

    return (
        <span ref={ref} className={className}>
            {displayValue}
        </span>
    )
}
