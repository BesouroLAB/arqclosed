import { NextResponse } from 'next/server';

// For simplicity and immediate compatibility in this Next.js API route demo,
// we will interact with the APIs via standard fetch.

export const runtime = 'edge'; // Optional: Use Edge runtime for faster cold starts
export const maxDuration = 60; // Allow more time for processing

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const audioFile = formData.get('audio') as Blob | null;
        let textInput = formData.get('text') as string | null;

        const groqKey = process.env.GROQ_API_KEY;
        const openRouterKey = process.env.OPENROUTER_API_KEY;

        if (!groqKey || !openRouterKey) {
            return NextResponse.json(
                { error: 'API Keys missing in environment. Need GROQ_API_KEY and OPENROUTER_API_KEY.' },
                { status: 500 }
            );
        }

        // --- STEP 1: Audio Transcription via Groq (Whisper) ---
        let transcript = textInput;

        if (audioFile && !textInput) {
            // Prepare form data for Groq API
            const groqFormData = new FormData();
            groqFormData.append('file', audioFile, 'audio.webm');
            groqFormData.append('model', 'whisper-large-v3');
            groqFormData.append('language', 'pt'); // Force Portuguese
            groqFormData.append('response_format', 'json');

            const groqRes = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${groqKey}`,
                },
                body: groqFormData,
            });

            if (!groqRes.ok) {
                const errorData = await groqRes.text();
                console.error("Groq Whisper Error:", errorData);
                return NextResponse.json({ error: 'Falha na transcrição do áudio.' }, { status: 502 });
            }

            const groqData = await groqRes.json();
            transcript = groqData.text;
        }

        if (!transcript || transcript.trim() === "") {
            return NextResponse.json({ error: 'Não foi possível extrair texto do áudio fornecido.' }, { status: 400 });
        }

        // --- STEP 2: Logic Parsing via Llama 3.1 70B (OpenRouter) ---

        const systemPrompt = `
Você é uma inteligência artificial arquiteta especialista em extrair briefings estruturados a partir de depoimentos de clientes.
Seu objetivo é analisar o texto (transcrição de áudio) fornecido e retornar estritamente um objeto JSON com os dados do projeto arquitetônico deduzidos.

Extraia as seguintes informações:
- tipo: O tipo de projeto (residencial, comercial, reforma, interiores, consultoria, urbanismo)
- metragem: Metragem quadrada estimada (ex: "200m2", "150"). Tente extrair números acompanhados de "metros". Se não houver, retorne "A definir".
- localizacao: Cidade, bairro ou condomínio mencionado. Se não houver, "A definir".
- estilo: Descreva brevemente o estilo (ex: moderno, minimalista, rústico). Se não citado, "Contemporâneo".
- escopoSugerido: Uma lista de nomes de itens de escopo que o cliente sugeriu ou necessita (ex: ["Projeto Executivo", "Projeto de Iluminação", "Renderização 3D"]). Se ele pedir tudo, inclua os principais.

Retorne SOMENTE o JSON válido, sem markdown ou texto adicional ao redor.
Exemplo esperado:
{
  "tipo": "residencial",
  "metragem": "200",
  "localizacao": "Bairro Vila Nova",
  "estilo": "Moderno com muita madeira",
  "escopoSugerido": ["Projeto Arquitetônico Base", "Maquete 3D Interativa", "Projeto Luminotécnico"]
}
`;

        const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openRouterKey}`,
                'HTTP-Referer': 'https://arqclose.com.br', // Optional 
                'X-Title': 'ArqClose', // Optional
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.1-70b-instruct',
                response_format: { type: "json_object" }, // Guarantee JSON if model supports it
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: `Briefing do Cliente: "${transcript}"` }
                ],
                temperature: 0.1, // Low temp for more deterministic parsing
            }),
        });

        if (!orRes.ok) {
            const errorData = await orRes.text();
            console.error("OpenRouter Llama Error:", errorData);
            return NextResponse.json({ error: 'Falha no processamento inteligente.' }, { status: 502 });
        }

        const orData = await orRes.json();
        const rawContent = orData.choices[0].message.content;

        let parsedJSON;
        try {
            parsedJSON = JSON.parse(rawContent);
        } catch (e) {
            console.error("Failed to parse JSON from AI model:", rawContent);
            return NextResponse.json({ error: 'Modelo de IA retornou um formato inválido.', raw: rawContent }, { status: 500 });
        }

        // Return the final packaged data to the frontend
        return NextResponse.json({
            success: true,
            transcript: transcript,
            parsedData: parsedJSON
        });

    } catch (e: any) {
        console.error("API Route /demonstrativo exception:", e);
        return NextResponse.json({ error: 'Erro interno no servidor.', details: e.message }, { status: 500 });
    }
}
