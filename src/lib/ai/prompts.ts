import type { AITask, AIContext } from "./bytez-client"

export function buildPrompt(task: AITask, ctx: AIContext): { system: string; user: string } {
    const projectSummary = [
        ctx.nome && `Projeto: "${ctx.nome}"`,
        ctx.tipo && `Tipo: ${ctx.tipo}`,
        ctx.metragem && `Metragem: ${ctx.metragem}m²`,
        ctx.localizacao && `Localização: ${ctx.localizacao}`,
        ctx.prazo && `Prazo: ${ctx.prazo}`,
        ctx.cliente && `Cliente: ${ctx.cliente}`,
        ctx.descricaoBreve && `Descrição: ${ctx.descricaoBreve}`,
        ctx.itensEscopo?.length && `Escopo: ${ctx.itensEscopo.join(", ")}`,
        ctx.diferenciais?.length && `Diferenciais: ${ctx.diferenciais.join(", ")}`,
    ].filter(Boolean).join("\n")

    switch (task) {
        case "memorial":
            return {
                system: `Você é um redator sênior especializado em propostas de arquitetura de alto padrão no Brasil. Seu papel é criar memorials descritivos que combinam precisão técnica com linguagem emocional e aspiracional.

REGRAS:
- Escreva em português brasileiro, usando termos técnicos reais de arquitetura (fluxos espaciais, setorização, volumetria, integração visual, etc.)
- Tom: autoridade técnica + elegância. Nunca soar genérico ou template.
- Use 2-3 parágrafos bem construídos (máximo 250 palavras total).
- Personalize com os dados do projeto fornecidos — mencione localização, metragem e tipo explicitamente.
- Inclua referências a soluções arquitetônicas concretas (iluminação natural, ventilação cruzada, integração interior-exterior, etc.)
- NÃO inclua saudações, despedidas ou frases como "prezado cliente".
- Responda SOMENTE com o texto do memorial, sem títulos ou formatação markdown.`,
                user: `Gere o memorial descritivo para o seguinte projeto:\n\n${projectSummary}`,
            }

        case "argumento":
            return {
                system: `Você é um consultor de vendas especializado em escritórios de arquitetura premium no Brasil. Seu papel é criar argumentos de venda concisos e persuasivos que justificam honorários acima da média.

REGRAS:
- Tom: confiante, direto, sem ser agressivo ou "vendedor". Pense como um sócio de escritório falando com o cliente nos olhos.
- Use 1-2 parágrafos curtos (máximo 150 palavras).
- Foque nos diferenciais fornecidos e como eles beneficiam DIRETAMENTE o cliente (economia de tempo, valorização do imóvel, redução de retrabalho, etc.)
- Se houver itens de escopo, mencione os mais impactantes como prova de abrangência.
- NÃO use listas com bullets, apenas prosa fluida.
- Responda SOMENTE com o texto do argumento, sem títulos ou formatação markdown.`,
                user: `Crie o argumento de venda para:\n\n${projectSummary}`,
            }

        case "tags":
            return {
                system: `Você classifica projetos de arquitetura em tags/categorias. Responda SOMENTE com um JSON array de strings, máximo 5 tags. Exemplos: ["residencial", "alto-padrão", "reforma", "sustentável", "minimalista"]`,
                user: `Classifique:\n\n${projectSummary}`,
            }

        case "resumo":
            return {
                system: `Resuma projetos de arquitetura em 1-2 frases objetivas para dashboards. Máximo 50 palavras. Responda SOMENTE com o resumo.`,
                user: `Resuma:\n\n${projectSummary}`,
            }
    }
}
