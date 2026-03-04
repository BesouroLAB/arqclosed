// ArqClose Motion Design System — Tokens centralizados

export const easings = {
    // Curva principal — "desdobrar de planta"
    smooth: [0.16, 1, 0.3, 1] as const,
    // Curva de saída — "papel voltando à pasta"
    exit: [0.7, 0, 0.84, 0] as const,
    // Linear constante — scan lines, rotações
    linear: "linear" as const,
}

export const durations = {
    instant: 0.15,
    fast: 0.25,
    normal: 0.4,
    slow: 0.7,
    dramatic: 1.2,
}

export const staggerValues = {
    fast: 0.04,
    normal: 0.08,
    slow: 0.15,
}

// Reusable variant presets
export const variants = {
    fadeUp: {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: durations.normal, ease: easings.smooth } },
    },
    fadeIn: {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: durations.normal } },
    },
    slideRight: {
        hidden: { opacity: 0, x: -15 },
        show: { opacity: 1, x: 0, transition: { duration: durations.normal, ease: easings.smooth } },
    },
    stagger: {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: staggerValues.normal } },
    },
    staggerFast: {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: staggerValues.fast } },
    },
}
