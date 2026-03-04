import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js'

export const runtime = 'edge';
export const maxDuration = 60;

// Helper to authenticate request
function createAuthClient(request: Request) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://gebzftenhvwzvgizdzde.supabase.co"
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy'
    const authHeader = request.headers.get('authorization')
    return createClient(supabaseUrl, supabaseServiceKey, {
        global: { headers: authHeader ? { Authorization: authHeader } : {} }
    })
}

export async function POST(req: Request) {
    try {
        const supabase = createAuthClient(req);
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        let officeContext = "N/A";

        // If authenticated, get their office settings to inject into the AI context
        if (!authError && user) {
            const { data: settings } = await supabase
                .from('office_settings')
                .select('*')
                .eq('user_id', user.id)
                .single();

            if (settings) {
                officeContext = `
Nome do Escritório: ${settings.office_name || 'Design Studio'}
Nome do Arquiteto: ${settings.architect_name || 'Arquiteto Responsável'}
Filosofia Padrão: ${settings.default_presentation_style || 'Bauhaus Contemporâneo'}
                `.trim();
            }
        }

        const formData = await req.formData();
        let textInput = formData.get('text') as string | null;

        const openRouterKey = process.env.OPENROUTER_API_KEY;

        if (!openRouterKey) {
            return NextResponse.json({ error: 'Configuração de chave OpenRouter ausente no servidor.' }, { status: 500 });
        }

        let transcript = textInput || "";

        if (!transcript || transcript.trim() === "") {
            return NextResponse.json({ error: 'Briefing vazio. Por favor, forneça detalhes do projeto.' }, { status: 400 });
        }

        // --- STEP 2: Logic Parsing via Llama 3.1 70B (OpenRouter) ---
        const systemPrompt = `Você é um Arquiteto de Elite e Estrategista Comercial. Sua missão é transformar um briefing bruto em uma proposta de alto luxo.
Sua escrita deve ser imersiva, usando técnicas de Neuromarketing para encantar o cliente.

ESTRUTURA JSON OBRIGATÓRIA (RESPEITE AS CHAVES):
{
  "nome": "Um nome inspirador para o projeto (ex: House of Light, Refúgio Urbano)",
  "cliente": "Nome do cliente extraído",
  "tipo": "residencial | comercial | reforma | consultoria | interiores | urbanismo",
  "localizacao": "Cidade/Bairro",
  "metragem": "Área em m2 (apenas número)",
  "prazo": "Prazo total estimado (ex: 4 meses)",
  "estiloArquitetonico": "Ex: Minimalismo Escandinavo, Industrial Chic, Biofilia Moderna",
  "argumentoVenda": "O MANIFESTO: Uma frase poderosa e emocional de impacto que resume a alma da solução.",
  "memorial": "O CONCEITO: 3 a 4 frases descrevendo a experiência sensorial, materiais e o valor intangível do projeto.",
  "itens": [
    {
      "nome": "Fase do Projeto (ex: Estudo Preliminar)",
      "descricao": "Descreva o BENEFÍCIO e o que será entregue (Foco no valor)",
      "preco": 4500.00,
      "obrigatorio": true
    }
  ],
  "cronograma": [
    {
      "etapa": "Nome da Etapa",
      "prazo": "Semanas ou dias",
      "descricao": "O que acontece nesta fase"
    }
  ],
  "condicoesPagamento": "Sugestão de parcelamento premium",
  "garantias": "Texto curto sobre segurança técnica e normas ABNT"
}

REGRAS:
- Retorne APENAS o JSON puro.
- Se o briefing for vago, use sua expertise para sugerir um escopo completo e versátil.
- Preços: Use valores de mercado premium (Ex: R$ 80 a R$ 200 por m2 dependendo da complexidade).`;

        const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openRouterKey}`,
                'HTTP-Referer': 'https://arqclose.com.br',
                'X-Title': 'ArqClose',
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.1-70b-instruct',
                response_format: { type: "json_object" },
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: `Briefing do Cliente: "${transcript}"` }
                ],
                temperature: 0.2,
            }),
        });

        if (!orRes.ok) {
            return NextResponse.json({ error: 'Falha na inteligência lógica da Llama.' }, { status: 502 });
        }

        const orData = await orRes.json();
        const rawContent = orData.choices[0].message.content;

        let parsedJSON;
        try {
            parsedJSON = JSON.parse(rawContent);
        } catch (e) {
            return NextResponse.json({ error: 'Falha ao montar o pacote da proposta (JSON Parsing Error).', raw: rawContent }, { status: 500 });
        }

        // Return the final data to the Wizard UI Preview (Frontend handles saving it later via POST /api/proposals)
        return NextResponse.json({
            success: true,
            transcript: transcript,
            proposalData: parsedJSON
        });

    } catch (e: any) {
        console.error("API Route /proposals/generate exception:", e);
        return NextResponse.json({ error: 'Erro interno no Assistente IA.', details: e.message }, { status: 500 });
    }
}
