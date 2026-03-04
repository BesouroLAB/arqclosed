"use client"

import { useState, useCallback } from "react"

interface AIGenerationState {
    generate: (task: string, context: Record<string, any>) => Promise<string>
    isLoading: boolean
    error: string | null
    lastModel: string | null
}

export function useAIGeneration(): AIGenerationState {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [lastModel, setLastModel] = useState<string | null>(null)

    const generate = useCallback(async (task: string, context: Record<string, any>): Promise<string> => {
        setIsLoading(true)
        setError(null)

        try {
            const res = await fetch("/api/ai/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ task, context }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || `HTTP ${res.status}`)
            }

            setLastModel(data.model || null)
            return data.result
        } catch (err: any) {
            const msg = err.message || "Falha na geração. Tente novamente."
            setError(msg)
            throw err
        } finally {
            setIsLoading(false)
        }
    }, [])

    return { generate, isLoading, error, lastModel }
}
