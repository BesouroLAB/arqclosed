import { NextRequest, NextResponse } from "next/server"
import { generateWithRouting, type AITask, type AIContext } from "@/lib/ai/bytez-client"
import { logAIGeneraton } from "@/lib/ai/logger"

const VALID_TASKS: AITask[] = ["memorial", "argumento", "tags", "resumo"]

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { task, context } = body as { task: string; context: AIContext }

        if (!task || !VALID_TASKS.includes(task as AITask)) {
            return NextResponse.json(
                { error: `Invalid task. Must be one of: ${VALID_TASKS.join(", ")}` },
                { status: 400 }
            )
        }

        const { result, model, usage, provider } = await generateWithRouting(task as AITask, context || {})

        // Log sucess call with REAL receipt and provider info
        logAIGeneraton({
            task: task as AITask,
            model,
            provider,
            prompt_tokens: usage.prompt_tokens,
            completion_tokens: usage.completion_tokens,
            status: "success",
            user: "Tiago Fernandes"
        })

        return NextResponse.json({ result, model, task, usage, provider })
    } catch (err: any) {
        console.error("[ArqClose AI] Route error:", err)

        // Log error call
        logAIGeneraton({
            task: "unknown",
            model: "error-catch",
            provider: "none",
            prompt_tokens: 0,
            completion_tokens: 0,
            status: "error",
            user: "Tiago Fernandes"
        })

        if (err.message?.includes("BYTEZ_API_KEY")) {
            return NextResponse.json(
                { error: "AI service not configured. Add BYTEZ_API_KEY to .env.local" },
                { status: 503 }
            )
        }

        return NextResponse.json(
            { error: err.message || "AI generation failed" },
            { status: 500 }
        )
    }
}
