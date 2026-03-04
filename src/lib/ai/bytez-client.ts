import Bytez from "bytez.js"
import { buildPrompt } from "./prompts"

const BYTEZ_API_KEY = process.env.BYTEZ_API_KEY
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY
const KIMI_API_KEY = process.env.KIMI_API_KEY

const sdk = BYTEZ_API_KEY && BYTEZ_API_KEY !== "your_bytez_key_here" ? new Bytez(BYTEZ_API_KEY) : null

export type AITask = "memorial" | "argumento" | "tags" | "resumo"

const MODEL_ROUTING: Record<AITask, string> = {
    memorial: "meta-llama/llama-3.1-70b-instruct",
    argumento: "meta-llama/llama-3.1-70b-instruct",
    tags: "meta-llama/llama-3.1-8b-instruct",
    resumo: "meta-llama/llama-3.1-8b-instruct",
}

export interface AIContext {
    nome?: string
    tipo?: string
    metragem?: string
    localizacao?: string
    descricaoBreve?: string
    cliente?: string
    itensEscopo?: string[]
    diferenciais?: string[]
    prazo?: string
}

export async function generateWithRouting(task: AITask, context: AIContext): Promise<{
    result: string;
    model: string;
    provider: string;
    usage: { prompt_tokens: number; completion_tokens: number }
}> {
    const modelId = MODEL_ROUTING[task]
    const { system, user } = buildPrompt(task, context)

    // Option 1: Try Primary (Bytez)
    if (sdk) {
        try {
            const model = sdk.model(modelId)
            const response = await model.run([
                { role: "system", content: system },
                { role: "user", content: user },
            ]) as any
            const { error, output } = response as any

            if (!error && output) {
                const text = typeof output === "string"
                    ? output
                    : Array.isArray(output)
                        ? output.map((o: any) => o?.generated_text || o?.message?.content || "").join("")
                        : output?.generated_text || output?.message?.content || JSON.stringify(output)

                const usage = response.usage || output?.usage || {
                    prompt_tokens: Math.ceil((system.length + user.length) / 4),
                    completion_tokens: Math.ceil(text.length / 4)
                }

                return {
                    result: text.trim(), model: modelId, provider: "bytez", usage: {
                        prompt_tokens: usage.prompt_tokens || usage.input_tokens || 0,
                        completion_tokens: usage.completion_tokens || usage.output_tokens || 0
                    }
                }
            }
        } catch (e) {
            console.warn("[ArqClose AI] Bytez primary failed, trying fallback...", e)
        }
    }

    // Option 2: Try OpenRouter (Fallback)
    if (OPENROUTER_API_KEY) {
        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                    "HTTP-Referer": "https://arqclose.com",
                    "X-Title": "ArqClose App",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: modelId.includes("70b") ? "meta-llama/llama-3.1-405b" : "meta-llama/llama-3.1-70b", // Upgrading fallback quality
                    messages: [
                        { role: "system", content: system },
                        { role: "user", content: user },
                    ],
                }),
            })

            const data = await response.json()
            if (data.choices?.[0]?.message?.content) {
                return {
                    result: data.choices[0].message.content,
                    model: data.model || modelId,
                    provider: "openrouter",
                    usage: data.usage ? {
                        prompt_tokens: data.usage.prompt_tokens || 0,
                        completion_tokens: data.usage.completion_tokens || 0
                    } : {
                        prompt_tokens: Math.ceil((system.length + user.length) / 4),
                        completion_tokens: Math.ceil(data.choices[0].message.content.length / 4)
                    },
                }
            }
        } catch (e) {
            console.error("[ArqClose AI] OpenRouter fallback failed:", e)
        }
    }

    throw new Error("No AI provider available. Check .env.local configuration.")
}
