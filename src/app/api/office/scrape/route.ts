import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'edge';
export const maxDuration = 60;

function createAuthClient(request: Request) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    const authHeader = request.headers.get('authorization');
    return createClient(supabaseUrl, supabaseServiceKey, {
        global: { headers: authHeader ? { Authorization: authHeader } : {} }
    });
}

export async function POST(req: Request) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL é obrigatória' }, { status: 400 });
        }

        // 1. Fetch the website content
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        if (!response.ok) {
            return NextResponse.json({ error: 'Não foi possível acessar o site fornecido.' }, { status: 502 });
        }

        const html = await response.text();

        // Simple heuristic: extract text from common tags to avoid sending massive HTML to LLM
        const textContent = html
            .replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gmu, '')
            .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gmu, '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .substring(0, 10000); // Limit to 10k chars for the API context

        // 2. Process with LLM (OpenRouter Llama 3.1)
        const openRouterKey = process.env.OPENROUTER_API_KEY;
        const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openRouterKey}`,
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.1-70b-instruct',
                response_format: { type: "json_object" },
                messages: [
                    {
                        role: 'system',
                        content: `Você é uma IA especializada em inteligência de mercado para arquitetura.
Seu objetivo é analisar o texto bruto extraído de um site de escritório de arquitetura e retornar um JSON com os dados do escritório.

Extraia as seguintes informações:
- office_name: O nome comercial do escritório.
- architect_name: O nome do arquiteto principal (se houver).
- bio: Uma descrição curta e elegante da filosofia do escritório (máximo 3 frases).
- address: Endereço físico ou cidade de atuação.
- style_profile: Uma análise do estilo (ex: minimalista, luxo, sustentável, contemporâneo).

RETORNE APENAS O JSON.`
                    },
                    { role: 'user', content: `Conteúdo do Site: ${textContent}` }
                ],
                temperature: 0.1,
            }),
        });

        if (!orRes.ok) {
            return NextResponse.json({ error: 'Falha na inteligência de extração.' }, { status: 502 });
        }

        const orData = await orRes.json();
        const scrapedData = JSON.parse(orData.choices[0].message.content);

        // 3. Optional: Try to find a logo URL in the HTML (very basic)
        const logoMatch = html.match(/<img[^>]+src="([^">]+logo[^">]+)"/i) || html.match(/<link[^>]+rel="icon"[^>]+href="([^">]+)"/i);
        if (logoMatch && logoMatch[1]) {
            let logoUrl = logoMatch[1];
            if (!logoUrl.startsWith('http')) {
                const urlObj = new URL(url);
                logoUrl = `${urlObj.protocol}//${urlObj.host}${logoUrl.startsWith('/') ? '' : '/'}${logoUrl}`;
            }
            scrapedData.logo_url = logoUrl;
        }

        return NextResponse.json({ success: true, data: scrapedData });

    } catch (e: any) {
        console.error("Office Scrape Error:", e);
        return NextResponse.json({ error: 'Erro interno ao processar o site.' }, { status: 500 });
    }
}
