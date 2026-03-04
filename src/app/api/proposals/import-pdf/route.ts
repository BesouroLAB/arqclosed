import { NextResponse } from 'next/server';

export const maxDuration = 120;

// ─── Stage 1: Faithful Extraction Prompt ──────────────────────────────────────
const EXTRACTION_PROMPT = `Você é um extrator de documentos. Analise este PDF de proposta de arquitetura / design de interiores e extraia TODAS as informações encontradas.

Retorne em JSON com as seções listadas abaixo. Se alguma seção não existir no PDF, use string vazia "" ou array vazio [].

{
  "titulo_projeto": "Título exato do projeto",
  "nome_cliente": "Nome do cliente (se mencionado)",
  "dados_contato": {
    "email": "",
    "telefone": "",
    "endereco": ""
  },
  "nome_escritorio": "Nome do escritório / profissional responsável",
  "registro_profissional": "CAU, CREA ou outro registro (se mencionado)",
  "apresentacao_escritorio": "Texto COMPLETO sobre o escritório (quem somos, visão, missão, diferenciais) — copie fielmente, sem resumir",
  "metodologia": [
    { "titulo": "Nome da etapa de trabalho", "descricao": "Descrição completa" }
  ],
  "escopo": [
    { "nome": "Nome da etapa/entrega", "descricao": "Descrição completa da entrega" }
  ],
  "valores": [
    { "nome": "Nome do item", "preco": 0 }
  ],
  "condicoes_pagamento": "Texto completo das condições de pagamento",
  "cronograma": [
    { "fase": "Nome da fase", "duracao": "Prazo estimado", "descricao": "O que acontece nessa fase" }
  ],
  "garantias": "Texto completo sobre garantias, normas técnicas, RRT, responsabilidades",
  "depoimentos": [
    { "texto": "Citação do cliente", "autor": "Nome do cliente", "cargo": "Tipo de projeto ou cargo" }
  ],
  "fechamento": "Frase de fechamento ou chamada para ação encontrada no PDF",
  "informacoes_adicionais": "Qualquer texto relevante que não se encaixe nas categorias acima"
}

REGRAS ABSOLUTAS:
- Extraia dados REAIS do PDF. Não invente, não resuma, não altere nada.
- Preços devem ser números (ex: 15000, não "R$ 15.000,00").
- Copie os textos FIELMENTE como aparecem no documento.
- Retorne APENAS o JSON puro, sem markdown, sem backticks.`;

// ─── Stage 2: Craft.js Builder Prompt ─────────────────────────────────────────
const BUILDER_PROMPT = `Você é um especialista em montar propostas visuais. Receba os dados extraídos de um PDF e gere o JSON serializado do Craft.js.

## BLOCOS DISPONÍVEIS (use SOMENTE estes):

### AwarenessNode (Capa do Projeto) — OBRIGATÓRIO, sempre primeiro
Props: projectTitle (string), clientName (string), coverImage (string url, default ""), coverHeight (number, default 700), titleSize (number, default 80), subtitleSize (number, default 24), textColor (string, default "#ffffff"), logoUrl (string), showLogo (boolean), isFullCover (boolean)

### BrandingNode (Cabeçalho / Identidade) — use se houver info do escritório
Props: logoUrl (string), primaryColor (string, default "#000000"), secondaryColor (string, default "#FF4D00"), companyName (string), backgroundColor (string, default "transparent")

### AuthorityNode (Apresentação do Escritório) — use se houver texto sobre o escritório
Props: title (string), content (string), fontSize (number, default 24), textColor (string, default "#000000"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#ffffff")

### MethodologyNode (Metodologia) — use se houver etapas de trabalho
Props: title (string), subtitle (string), steps (array de {id, title, description}), titleSize (number, default 28), contentSize (number, default 14), textColor (string, default "#ffffff"), cardBgColor (string, default "rgba(255,255,255,0.05)"), cardTextColor (string, default "#ffffff"), numberColor (string, default "#FF4D00"), numberBgColor (string, default "rgba(255,77,0,0.15)"), paddingType (string, default "lg"), bgType (string, default "color"), bgColor (string, default "#111111")

### ScopeNode (Escopo) — use se houver lista de entregas
Props: title (string), items (array de {id, nome, description}), baseFontSize (number, default 14), textColor (string, default "#000000"), iconColor (string, default "#FF4D00"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#ffffff")

### InvestmentNode (Investimento / Preços) — use se houver valores
Props: title (string), items (array de {id, nome, preco}), paymentConditions (string), conditionsFontSize (number, default 18), textColor (string, default "#ffffff"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#000000"), bgGradient (string, default "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)")

### TimelineNode (Cronograma) — use se houver cronograma
Props: title (string), items (array de {id, phase, duration, description}), titleSize (number, default 28), contentSize (number, default 14), textColor (string, default "#000000"), accentColor (string, default "#FF4D00"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#ffffff")

### GuaranteeNode (Garantias) — use se houver garantias/normas
Props: title (string), content (string), textColor (string, default "#000000"), iconColor (string, default "#FF4D00"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#F8F8F8")

### TestimonialNode (Depoimento) — use se houver depoimentos de clientes
Props: quote (string), authorName (string), authorRole (string), authorImage (string, default ""), textColor (string, default "#000000"), accentColor (string, default "#FF4D00"), paddingType (string, default "lg"), bgType (string, default "color"), bgColor (string, default "#FAFAFA")

### TextNode (Texto Livre) — use para informações extras que não cabem nos blocos acima
Props: content (string), fontSize (number, default 16), textColor (string, default "#000000"), textAlign (string "left"|"center"|"right", default "left"), paddingType (string, default "md"), bgType (string, default "color"), bgColor (string, default "#ffffff")

### DividerNode (Separador) — use para separar seções visualmente
Props: style (string "line"|"space"|"dots", default "line"), color (string, default "#000000"), thickness (number, default 1), marginY (number, default 32)

### ClosingNode (Assinatura / CTA) — OBRIGATÓRIO, sempre por último
Props: title (string), ctaText (string, default "Aprovar Orçamento"), ctaUrl (string, default ""), titleColor (string, default "#000000"), buttonBgColor (string, default "#000000"), buttonTextColor (string, default "#ffffff"), paddingType (string, default "xl"), bgType (string, default "color"), bgColor (string, default "#ffffff")

## FORMATO DO OUTPUT

Retorne um JSON com esta estrutura EXATA (Craft.js serialized state):

{
  "ROOT": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {},
    "displayName": "Página (Container)",
    "custom": {},
    "hidden": false,
    "nodes": ["id1", "id2", "id3", ...],
    "linkedNodes": {}
  },
  "id1": {
    "type": { "resolvedName": "AwarenessNode" },
    "isCanvas": false,
    "props": { ... },
    "displayName": "Capa do Projeto",
    "custom": {},
    "parent": "ROOT",
    "hidden": false,
    "nodes": [],
    "linkedNodes": {}
  },
  ...
}

## REGRAS ABSOLUTAS:
1. Use SOMENTE dados da extração. Não invente nada.
2. AwarenessNode SEMPRE primeiro, ClosingNode SEMPRE por último.
3. Gere IDs únicos de 10 caracteres alfanuméricos para cada node.
4. Cada item em arrays (steps, items, etc.) precisa de um campo "id" único.
5. Use os displayName em português conforme listados acima.
6. Escolha os blocos adequados ao conteúdo — não inclua blocos vazios.
7. Retorne APENAS o JSON puro, sem markdown, sem backticks.

## DADOS EXTRAÍDOS DO PDF:
`;

export async function POST(req: Request) {
    try {
        const geminiKey = process.env.GEMINI_API_KEY;

        if (!geminiKey) {
            return NextResponse.json(
                { error: 'Chave da Gemini API não configurada. Adicione GEMINI_API_KEY ao .env.local.' },
                { status: 500 }
            );
        }

        const formData = await req.formData();
        const file = formData.get('pdf') as File | null;

        if (!file || file.type !== 'application/pdf') {
            return NextResponse.json(
                { error: 'Envie um arquivo PDF válido.' },
                { status: 400 }
            );
        }

        // Convert PDF to base64
        const arrayBuffer = await file.arrayBuffer();
        const base64Pdf = Buffer.from(arrayBuffer).toString('base64');

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`;

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // STAGE 1: Faithful Extraction (PDF → raw JSON)
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        const extractionResponse = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        {
                            inlineData: {
                                mimeType: "application/pdf",
                                data: base64Pdf
                            }
                        },
                        { text: EXTRACTION_PROMPT }
                    ]
                }],
                generationConfig: {
                    temperature: 0.1,
                    responseMimeType: "application/json"
                }
            })
        });

        if (!extractionResponse.ok) {
            const errBody = await extractionResponse.text();
            console.error("Gemini API error (Stage 1 - Extraction):", errBody);

            if (errBody.includes("SERVICE_DISABLED")) {
                return NextResponse.json(
                    { error: 'A API do Google Gemini está desativada no seu projeto. Ative a "Generative Language API" no Google Cloud Console: https://console.developers.google.com/apis/api/generativelanguage.googleapis.com' },
                    { status: 502 }
                );
            }

            return NextResponse.json(
                { error: 'Falha ao ler o PDF com a IA. Verifique sua chave API ou tente novamente.' },
                { status: 502 }
            );
        }

        const extractionData = await extractionResponse.json();
        const rawExtraction = extractionData?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!rawExtraction) {
            return NextResponse.json(
                { error: 'A IA não conseguiu ler o PDF. O documento pode estar vazio ou escaneado (sem texto selecionável).' },
                { status: 422 }
            );
        }

        let parsedExtraction;
        try {
            const cleanJson = rawExtraction.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            parsedExtraction = JSON.parse(cleanJson);
        } catch (e) {
            console.error("JSON parse error from Stage 1:", rawExtraction);
            return NextResponse.json(
                { error: 'Falha ao interpretar os dados extraídos. Tente com outro PDF.', raw: rawExtraction },
                { status: 500 }
            );
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // STAGE 2: Craft.js State Builder (raw JSON → serialized editor state)
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        const builderResponse = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: BUILDER_PROMPT + JSON.stringify(parsedExtraction, null, 2) }
                    ]
                }],
                generationConfig: {
                    temperature: 0.2,
                    responseMimeType: "application/json"
                }
            })
        });

        if (!builderResponse.ok) {
            const errBody = await builderResponse.text();
            console.error("Gemini API error (Stage 2 - Builder):", errBody);
            return NextResponse.json(
                { error: 'Falha ao montar os blocos da proposta. Tente novamente.' },
                { status: 502 }
            );
        }

        const builderData = await builderResponse.json();
        const rawCraftState = builderData?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!rawCraftState) {
            return NextResponse.json(
                { error: 'A IA não conseguiu montar os blocos. Tente novamente.' },
                { status: 422 }
            );
        }

        let craftjsState;
        try {
            const cleanJson = rawCraftState.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            craftjsState = JSON.parse(cleanJson);
        } catch (e) {
            console.error("JSON parse error from Stage 2:", rawCraftState);
            return NextResponse.json(
                { error: 'Falha ao interpretar os blocos gerados. Tente novamente.', raw: rawCraftState },
                { status: 500 }
            );
        }

        // Validate minimum structure
        if (!craftjsState.ROOT || !craftjsState.ROOT.nodes || craftjsState.ROOT.nodes.length === 0) {
            return NextResponse.json(
                { error: 'A IA gerou uma proposta vazia. Tente com um PDF mais detalhado.' },
                { status: 422 }
            );
        }

        return NextResponse.json({
            success: true,
            extractedData: parsedExtraction,
            craftjsState: JSON.stringify(craftjsState)
        });

    } catch (e: any) {
        console.error("API Route /proposals/import-pdf exception:", e);
        return NextResponse.json(
            { error: 'Erro interno ao processar o PDF.', details: e.message },
            { status: 500 }
        );
    }
}
