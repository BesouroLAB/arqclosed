import { NextResponse } from 'next/server';

export const maxDuration = 120;

// ─── Stage 1: Faithful Extraction Prompt ──────────────────────────────────────
const EXTRACTION_PROMPT = `Você é um Analista de Dados extraindo informações de um PDF de proposta de arquitetura. Extraia TODOS os dados técnicos e analise a identidade visual.

Retorne em JSON ESTRITO com as seções abaixo:

{
  "conteudo": {
    "titulo_projeto": "Título exato",
    "nome_cliente": "Nome do cliente",
    "dados_contato": { "email": "", "telefone": "", "endereco": "" },
    "nome_escritorio": "Nome do escritório",
    "apresentacao_escritorio": "Texto original inteiro sobre o escritório",
    "metodologia": [ { "titulo": "Etapa", "descricao": "Texto original" } ],
    "escopo": [ { "nome": "Entrega", "descricao": "Texto original" } ],
    "valores": [ { "nome": "Item", "preco": 0 } ],
    "condicoes_pagamento": "Texto original",
    "cronograma": [ { "fase": "Nome", "duracao": "Prazo", "descricao": "Texto" } ],
    "garantias": "Garantias originais",
    "depoimentos": [ { "texto": "Citação", "autor": "Nome" } ],
    "fechamento": "Texto original",
    "informacoes_adicionais": "Qualquer outra regra"
  },
  "identidade_visual": {
    "vibe": "Descreva em 3 palavras",
    "cor_primaria_hex": "HEX principal",
    "cor_secundaria_hex": "HEX secundária",
    "cor_fundo_ideia": "HEX para o bg"
  }
}

REGRAS:
- Retorne APENAS o JSON puro.`;

// ─── Stage 2: Neuromarketing Copywriter Prompt ────────────────────────────────
const COPYWRITER_PROMPT = `Você é um Especialista em Neuromarketing. 
Reescreva a proposta para ALTA CONVERSÃO. 

{STYLE_PROMPT_INSTRUCTION}

Retorne um JSON ESTRITO:
{
  "apresentacao_escritorio_copy": "Copy matadora",
  "metodologia_copy": [ { "titulo": "Título de Valor", "descricao": "Copy curta" } ],
  "escopo_copy": [ { "nome": "Nome valorizado", "descricao": "Copy curta" } ],
  "fechamento_copy": "CTA de impacto"
}`;

// ─── Stage 3: Craft.js Visual Builder Prompt ──────────────────────────────────
const BUILDER_PROMPT = `Você é um Diretor de Arte (UI/UX). Monte o JSON do Craft.js.

MANDATÓRIO: Cada nó DEVE ter exatamente esta estrutura:
"id": {
  "type": { "resolvedName": "Componente" },
  "isCanvas": false,
  "props": { ... },
  "displayName": "Nome",
  "custom": {},
  "hidden": false,
  "nodes": [],
  "linkedNodes": {},
  "parent": "ROOT"
}

Componentes Disponíveis (USE ESTES NOMES EXATOS em resolvedName): 
AwarenessNode, AuthorityNode, ScopeNode, InvestmentNode, GuaranteeNode, ClosingNode, TimelineNode, MethodologyNode, TextNode, DividerNode, BrandingNode, TestimonialNode, ImageNode.

O ROOT deve ser um Container com isCanvas: true.

{STYLE_PROMPT_INSTRUCTION}

Retorne o JSON COMPLETO começando por "ROOT":
{
  "ROOT": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {},
    "displayName": "Página",
    "custom": {},
    "hidden": false,
    "nodes": ["node1", "node2"],
    "linkedNodes": {},
    "parent": "null"
  },
  "node1": { ... }
}`;

export async function POST(req: Request) {
  try {
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) return NextResponse.json({ error: 'Falta GEMINI_API_KEY' }, { status: 500 });

    const formData = await req.formData();
    const file = formData.get('pdf') as File | null;
    const stylePrompt = formData.get('stylePrompt') as string || "";

    if (!file || file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Envie um PDF válido' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Pdf = Buffer.from(arrayBuffer).toString('base64');
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;

    // STAGE 1: Extraction
    const extResp = await fetch(geminiUrl, {
      method: 'POST',
      body: JSON.stringify({
        contents: [{ parts: [{ inlineData: { mimeType: "application/pdf", data: base64Pdf } }, { text: EXTRACTION_PROMPT }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    if (!extResp.ok) return NextResponse.json({ error: 'Falha na extração Gemini' }, { status: 502 });
    const extJson = (await extResp.json()).candidates[0].content.parts[0].text;
    const parsedExtraction = JSON.parse(extJson);

    // STAGE 2: Copywriter
    const styleCopy = stylePrompt ? `Use este estilo: ${stylePrompt}` : "Seja persuasivo.";
    const copyResp = await fetch(geminiUrl, {
      method: 'POST',
      body: JSON.stringify({
        contents: [{ parts: [{ text: COPYWRITER_PROMPT.replace('{STYLE_PROMPT_INSTRUCTION}', styleCopy) + "\n\n" + JSON.stringify(parsedExtraction.conteudo) }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    const parsedCopy = copyResp.ok ? JSON.parse((await copyResp.json()).candidates[0].content.parts[0].text) : {};

    // STAGE 3A: Imagen 3
    let generatedImageUrl = "";
    try {
      const imagePrompt = `Architecture aerial view, ${parsedExtraction.identidade_visual.vibe}, premium, cinematic lighting, ${stylePrompt}`;
      const imagenUrl = `https://generativelanguage.googleapis.com/v1/projects/${process.env.GOOGLE_CLOUD_PROJECT}/locations/us-central1/publishers/google/models/imagen-3:predict?key=${geminiKey}`;
      // Note: Imagen typically needs Vertex AI or a specific API. Falling back to placeholder if it fails.
      const imgResp = await fetch(imagenUrl, {
        method: 'POST',
        body: JSON.stringify({ instances: [{ prompt: imagePrompt }] })
      });
      if (imgResp.ok) {
        const imgData = await imgResp.json();
        generatedImageUrl = `data:image/jpeg;base64,${imgData.predictions[0].bytesBase64Encoded}`;
      }
    } catch (e) { console.error("Imagen error", e); }

    // STAGE 3B: Builder
    const styleVisual = stylePrompt ? `Visual: ${stylePrompt}` : "";
    const buildResp = await fetch(geminiUrl, {
      method: 'POST',
      body: JSON.stringify({
        contents: [{ parts: [{ text: BUILDER_PROMPT.replace('{STYLE_PROMPT_INSTRUCTION}', styleVisual) + "\n\n" + JSON.stringify({ DADOS: parsedExtraction, COPY: parsedCopy, IMG: generatedImageUrl }) }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    if (!buildResp.ok) return NextResponse.json({ error: 'Falha no Builder' }, { status: 502 });
    const rawState = (await buildResp.json()).candidates[0].content.parts[0].text;
    const craftjsState = JSON.parse(rawState);

    return NextResponse.json({ success: true, craftjsState: JSON.stringify(craftjsState) });

  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: 'Erro interno', details: e.message }, { status: 500 });
  }
}
