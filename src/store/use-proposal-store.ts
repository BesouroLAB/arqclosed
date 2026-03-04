import { create } from 'zustand';

export interface ItemEscopo {
    id: string
    nome: string
    descricao: string
    preco: number
    obrigatorio: boolean
    selecionado: boolean
}

export interface EntregaCronograma {
    id: string
    etapa: string
    prazo: string
    descricao: string
}

export interface ImagemProjeto {
    id: string
    url: string
    legenda: string
    categoria: "terreno" | "referencia" | "render" | "planta" | "moodboard" | "foto_obra" | "outro"
    arquivo?: File
}

export interface PropostaData {
    // Etapa 1 - Briefing
    nome: string
    cliente: string
    emailCliente: string
    telefoneCliente: string
    tipo: "residencial" | "comercial" | "reforma" | "consultoria" | "interiores" | "urbanismo"
    localizacao: string
    metragem: string
    prazo: string
    descricaoBreve: string

    // Etapa 2 - Escopo & Preço
    itens: ItemEscopo[]

    // Etapa 3 - Mídia
    imagens: ImagemProjeto[]

    // Etapa 4 - Texto
    memorial: string
    argumentoVenda: string
    diferenciais: string[]

    // Etapa 5 - Personalização
    estiloArquitetonico: string
    validadeProposta: number // dias
    condicoesPagamento: string
    parcelas: number
    entradaPercentual: number
    cronograma: EntregaCronograma[]
    observacoesTecnicas: string
    garantias: string
    nomeArquiteto: string
    registroCAU: string
    corPrimaria: string
    corSecundaria: string
    logoUrl: string
    incluirTimeline: boolean
    incluirDepoimentos: boolean
    incluirPortfolio: boolean

    // Meta
    template: string
    builderState?: string
    status: "rascunho" | "pronta" | "publicada"
}

export const TEMPLATES: Record<string, { label: string; desc: string; itens: ItemEscopo[]; cronograma: EntregaCronograma[] }> = {
    residencial: {
        label: "Residencial Padrão",
        desc: "Projeto completo para casas e apartamentos",
        itens: [
            { id: "1", nome: "Estudo Preliminar", descricao: "Análise do terreno, condicionantes e primeiras soluções espaciais", preco: 3500, obrigatorio: true, selecionado: true },
            { id: "2", nome: "Anteprojeto", descricao: "Desenvolvimento da volumetria, fachadas e layouts aprovados", preco: 4500, obrigatorio: true, selecionado: true },
            { id: "3", nome: "Projeto Executivo", descricao: "Documentação técnica completa para execução da obra", preco: 8500, obrigatorio: true, selecionado: true },
            { id: "4", nome: "Projeto Luminotécnico", descricao: "Projeto de iluminação natural e artificial integrado", preco: 2800, obrigatorio: false, selecionado: false },
            { id: "5", nome: "Design de Interiores", descricao: "Especificação de materiais, mobiliário e acabamentos", preco: 5200, obrigatorio: false, selecionado: false },
            { id: "6", nome: "Projeto Hidrossanitário", descricao: "Instalações de água fria, quente, esgoto e drenagem", preco: 3800, obrigatorio: false, selecionado: false },
            { id: "7", nome: "Projeto Elétrico", descricao: "Instalações elétricas, automação e infraestrutura", preco: 3200, obrigatorio: false, selecionado: false },
            { id: "8", nome: "Acompanhamento de Obra", descricao: "Visitas semanais com relatório fotográfico durante execução", preco: 3200, obrigatorio: false, selecionado: false },
            { id: "9", nome: "Maquete 3D / Renderizações", descricao: "Renderizações realistas em alta resolução do projeto", preco: 2200, obrigatorio: false, selecionado: false },
        ],
        cronograma: [
            { id: "c1", etapa: "Estudo Preliminar", prazo: "15 dias", descricao: "Entrega dos estudos iniciais e análise do programa" },
            { id: "c2", etapa: "Anteprojeto", prazo: "30 dias", descricao: "Plantas, cortes, fachadas e volumetria 3D" },
            { id: "c3", etapa: "Projeto Executivo", prazo: "45 dias", descricao: "Documentação completa para aprovação e obra" },
        ],
    },
    reforma: {
        label: "Reforma Completa",
        desc: "Reformas residenciais e retrofit",
        itens: [
            { id: "1", nome: "Levantamento Cadastral", descricao: "Medição detalhada e documentação do estado atual", preco: 2200, obrigatorio: true, selecionado: true },
            { id: "2", nome: "Projeto de Reforma", descricao: "Proposta de intervenção com demolição/construção", preco: 5800, obrigatorio: true, selecionado: true },
            { id: "3", nome: "Especificação de Materiais", descricao: "Seleção, cotação e orçamento de materiais", preco: 2400, obrigatorio: true, selecionado: true },
            { id: "4", nome: "Maquete 3D", descricao: "Renderizações do antes/depois do projeto", preco: 1800, obrigatorio: false, selecionado: false },
            { id: "5", nome: "Gestão de Compras", descricao: "Cotação e aquisição junto a fornecedores homologados", preco: 1500, obrigatorio: false, selecionado: false },
            { id: "6", nome: "Acompanhamento de Obra", descricao: "Visitas semanais com controle de qualidade", preco: 2800, obrigatorio: false, selecionado: false },
        ],
        cronograma: [
            { id: "c1", etapa: "Levantamento", prazo: "7 dias", descricao: "Visita ao local e documentação fotográfica" },
            { id: "c2", etapa: "Projeto", prazo: "21 dias", descricao: "Proposta de intervenção com detalhamentos" },
            { id: "c3", etapa: "Especificação", prazo: "14 dias", descricao: "Materiais, fornecedores e cotações" },
        ],
    },
    consultoria: {
        label: "Consultoria Express",
        desc: "Orientação técnica sem projeto executivo",
        itens: [
            { id: "1", nome: "Visita Técnica", descricao: "Análise presencial do espaço com relatório técnico", preco: 950, obrigatorio: true, selecionado: true },
            { id: "2", nome: "Orientação de Layout", descricao: "Recomendações de distribuição espacial e fluxos", preco: 1200, obrigatorio: true, selecionado: true },
            { id: "3", nome: "Paleta de Materiais", descricao: "Sugestão de cores, revestimentos e referências", preco: 800, obrigatorio: false, selecionado: false },
            { id: "4", nome: "Reunião de Apresentação", descricao: "Apresentação formal das recomendações ao cliente", preco: 600, obrigatorio: false, selecionado: false },
        ],
        cronograma: [
            { id: "c1", etapa: "Visita Técnica", prazo: "3 dias", descricao: "Agendamento e visita presencial" },
            { id: "c2", etapa: "Relatório", prazo: "7 dias", descricao: "Entrega do relatório com recomendações" },
        ],
    },
    interiores: {
        label: "Design de Interiores",
        desc: "Projeto completo de ambientes internos",
        itens: [
            { id: "1", nome: "Briefing & Moodboard", descricao: "Levantamento de preferências e criação do moodboard", preco: 1800, obrigatorio: true, selecionado: true },
            { id: "2", nome: "Projeto de Layout", descricao: "Distribuição espacial, circulação e ergonomia", preco: 3200, obrigatorio: true, selecionado: true },
            { id: "3", nome: "Detalhamento de Marcenaria", descricao: "Projetos sob medida de armários, bancadas e painéis", preco: 4500, obrigatorio: true, selecionado: true },
            { id: "4", nome: "Especificação de Acabamentos", descricao: "Pisos, revestimentos, louças, metais e iluminação", preco: 2800, obrigatorio: false, selecionado: false },
            { id: "5", nome: "Personal Shopper", descricao: "Acompanhamento em lojas e negociação com fornecedores", preco: 2200, obrigatorio: false, selecionado: false },
            { id: "6", nome: "Renderização 3D Realista", descricao: "Imagens fotorrealistas dos ambientes projetados", preco: 1600, obrigatorio: false, selecionado: false },
        ],
        cronograma: [
            { id: "c1", etapa: "Moodboard", prazo: "7 dias", descricao: "Definição do conceito e referencias visuais" },
            { id: "c2", etapa: "Layout & Detalhamento", prazo: "30 dias", descricao: "Projeto completo com marcenaria" },
            { id: "c3", etapa: "Especificações", prazo: "14 dias", descricao: "Lista de materiais e fornecedores" },
        ],
    },
}

export const initialData: PropostaData = {
    nome: "",
    cliente: "",
    emailCliente: "",
    telefoneCliente: "",
    tipo: "residencial",
    localizacao: "",
    metragem: "",
    prazo: "",
    descricaoBreve: "",
    itens: TEMPLATES.residencial.itens,
    imagens: [],
    memorial: "",
    argumentoVenda: "",
    diferenciais: ["Projeto personalizado e exclusivo", "Atendimento humanizado e próximo", "Entregas dentro do prazo acordado"],
    estiloArquitetonico: "",
    validadeProposta: 15,
    condicoesPagamento: "parcelado",
    parcelas: 3,
    entradaPercentual: 30,
    cronograma: TEMPLATES.residencial.cronograma,
    observacoesTecnicas: "",
    garantias: "O projeto segue todas as normas técnicas da ABNT e diretrizes do CAU/BR. Inclui RRT (Registro de Responsabilidade Técnica) para todos os serviços contratados.",
    nomeArquiteto: "",
    registroCAU: "",
    corPrimaria: "#FF4D00",
    corSecundaria: "#121212",
    logoUrl: "",
    incluirTimeline: true,
    incluirDepoimentos: false,
    incluirPortfolio: true,
    template: "residencial",
    builderState: undefined,
    status: "rascunho",
}

interface ProposalStore {
    data: PropostaData;
    updateData: (partial: Partial<PropostaData>) => void;
    selectTemplate: (templateKey: string) => void;
    resetData: () => void;
}

export const useProposalStore = create<ProposalStore>()((set) => ({
    data: initialData,
    updateData: (partial) =>
        set((state) => ({
            data: { ...state.data, ...partial }
        })),
    selectTemplate: (templateKey) =>
        set((state) => {
            const t = TEMPLATES[templateKey]
            if (t) {
                return {
                    data: { ...state.data, template: templateKey, itens: t.itens, cronograma: t.cronograma }
                }
            }
            return state;
        }),
    resetData: () => set({ data: { ...initialData } })
}));
