export interface AICloudLog {
    id: string
    task: string
    model: string
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
    cost_brl: number
    status: "success" | "error"
    user?: string
    timestamp: Date
}

// Preços Reais (Est.) por Milhão de Tokens em BRL (Base: 1 USD = 5.00 BRL)
// Llama 70B: ~$0.65 prompt / $0.80 completion per 1M (ex: Groq/Bytez average)
const RATES = {
    "meta-llama/Meta-Llama-3.1-70B-Instruct": { input: 3.25, output: 4.50 }, // BRL per 1M
    "meta-llama/Meta-Llama-3.1-8B-Instruct": { input: 0.25, output: 0.35 },  // BRL per 1M
}

export function calculateRealCost(model: string, prompt: number, completion: number): number {
    const rate = RATES[model as keyof typeof RATES] || { input: 1.00, output: 1.50 }

    const inputCost = (prompt / 1_000_000) * rate.input
    const outputCost = (completion / 1_000_000) * rate.output

    return inputCost + outputCost
}

export async function logAIGeneraton(data: {
    task: string
    model: string
    provider: string
    prompt_tokens: number
    completion_tokens: number
    status: "success" | "error"
    user?: string
}) {
    const cost = calculateRealCost(data.model, data.prompt_tokens, data.completion_tokens)
    const logId = `LOG_${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    console.log(`[ArqClose Admin Intel] 🚀 REAL RECEIPT - ${logId}`)
    console.log(`| Task: ${data.task} | Model: ${data.model} | Provider: ${data.provider}`)
    console.log(`| Tokens: ${data.prompt_tokens} (in) + ${data.completion_tokens} (out) = ${data.prompt_tokens + data.completion_tokens}`)
    console.log(`| Cost: R$ ${cost.toFixed(6)}`)
    console.log(`| Status: ${data.status}`)
}
