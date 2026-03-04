export const BUILDER_TEMPLATES = {
    RESIDENCIAL_PREMIUM: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-br', 'node-1', 'node-2', 'node-3', 'node-4', 'node-5', 'node-6'],
            linkedNodes: {}
        },
        'node-br': {
            type: { resolvedName: 'BrandingNode' },
            isCanvas: false,
            props: { companyName: 'Studio ArqClose', primaryColor: '#000000', secondaryColor: '#FF4D00', logoUrl: '' },
            displayName: 'Identidade Visual',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Residência G.S.', clientName: 'Guilherme Santos' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-2': {
            type: { resolvedName: 'AuthorityNode' },
            isCanvas: false,
            props: { title: 'NOSSA FILOSOFIA', content: 'Transformamos concreto em poesia visual e conexão profunda com a natureza.' },
            displayName: 'Sobre Nós',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-3': {
            type: { resolvedName: 'ScopeNode' },
            isCanvas: false,
            props: {
                title: 'O QUE SERÁ ENTREGUE',
                items: [
                    { id: '1', nome: 'Estudo Preliminar', descricao: 'Análise de implantação, fluxos e volumetria inicial.' },
                    { id: '2', nome: 'Projeto Executivo', descricao: 'Detalhamento completo para execução em obra.' },
                    { id: '3', nome: 'Acompanhamento Técnico', descricao: 'Visitas semanais para garantir o rigor do projeto.' }
                ]
            },
            displayName: 'Escopo',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-4': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'INVESTIMENTO',
                items: [
                    { id: '1', nome: 'Honorários de Projeto', preco: 15000 },
                    { id: '2', nome: 'Gestão de Fornecedores', preco: 3500 }
                ],
                paymentConditions: '40% entrada + 60% na entrega do projeto final.'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-5': {
            type: { resolvedName: 'GuaranteeNode' },
            isCanvas: false,
            props: {
                title: 'SEGURANÇA E NORMAS',
                content: 'Projeto em total conformidade com a NBR 15575. Registro de RTT incluso.'
            },
            displayName: 'Garantia',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-6': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Pronto para começar?', ctaText: 'Aprovar Orçamento' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    },
    CONSULTORIA_EXPRESS: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-c1', 'node-c2', 'node-c3'],
            linkedNodes: {}
        },
        'node-c1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Consultoria de Interiores', clientName: 'Cliente Rápido' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-c2': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'VALOR DA CONSULTORIA',
                items: [{ id: '1', nome: 'Sessão 2h Online', preco: 450 }],
                paymentConditions: 'Pagamento integral antecipado.'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-c3': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Agendar Horário', ctaText: 'Reservar Agora' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    },
    PAISAGISMO: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-p1', 'node-p2', 'node-p3', 'node-p4', 'node-p5'],
            linkedNodes: {}
        },
        'node-p1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Projeto Paisagístico', clientName: 'Família Souza', coverImage: 'https://images.unsplash.com/photo-1558904541-efaa9ce6110f?q=80&w=2070&auto=format&fit=crop' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-p2': {
            type: { resolvedName: 'AuthorityNode' },
            isCanvas: false,
            props: { title: 'NOSSO VÍNCULO COM A NATUREZA', content: 'Projetamos áreas externas que integram a vida urbana com o bem-estar botânico.' },
            displayName: 'Sobre Nós',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-p3': {
            type: { resolvedName: 'ScopeNode' },
            isCanvas: false,
            props: {
                title: 'O QUE ESTÁ INCLUSO',
                items: [
                    { id: '1', nome: 'Planta Baixa Paisagística', descricao: 'Distribuição das espécies e forrações.' },
                    { id: '2', nome: 'Especificação Botânica', descricao: 'Catálogo de plantas adaptadas ao microclima.' }
                ]
            },
            displayName: 'Escopo',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-p4': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'INVESTIMENTO',
                items: [{ id: '1', nome: 'Projeto Paisagístico', preco: 6000 }],
                paymentConditions: '50% entrada + 50% na aprovação final.'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-p5': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Vamos florir seu espaço?', ctaText: 'Aprovar Orçamento' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    },
    COMERCIAL: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-co1', 'node-co2', 'node-co3', 'node-co4'],
            linkedNodes: {}
        },
        'node-co1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Projeto Comercial/Retail', clientName: 'Nova Loja', coverImage: 'https://images.unsplash.com/photo-1555529771-835f59bfc50a?q=80&w=1974&auto=format&fit=crop' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-co2': {
            type: { resolvedName: 'ScopeNode' },
            isCanvas: false,
            props: {
                title: 'ESCOPO COMERCIAL',
                items: [
                    { id: '1', nome: 'Layout Funcional', descricao: 'Otimização do fluxo de clientes e displays.' },
                    { id: '2', nome: 'Visual Merchandising', descricao: 'Projeto luminotécnico e vitrinismo.' }
                ]
            },
            displayName: 'Escopo',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-co3': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'INVESTIMENTO TOTAL',
                items: [
                    { id: '1', nome: 'Projeto Arquitetônico', preco: 25000 },
                    { id: '2', nome: 'Projeto Luminotécnico', preco: 4000 }
                ],
                paymentConditions: '3x sem juros ou 5% desc à vista.'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-co4': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Acelere suas Vendas', ctaText: 'Aprovar Proposta Comercial' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    },
    INFANTIL: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-i1', 'node-i2', 'node-i3'],
            linkedNodes: {}
        },
        'node-i1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Quarto Infantil Lúdico', clientName: 'Família Martins', coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-i2': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'VALOR DO PROJETO',
                items: [{ id: '1', nome: 'Projeto Interiores Quarto', preco: 3500 }],
                paymentConditions: 'Sinal de R$ 1.500 para início.'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-i3': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Um sonho de criança', ctaText: 'Iniciar o Projeto' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    },
    REFORMA_AMBIENTE: {
        ROOT: {
            type: { resolvedName: 'Container' },
            isCanvas: true,
            props: {},
            displayName: 'Página',
            custom: {},
            parent: null,
            hidden: false,
            nodes: ['node-r1', 'node-r2', 'node-r3', 'node-r4'],
            linkedNodes: {}
        },
        'node-r1': {
            type: { resolvedName: 'AwarenessNode' },
            isCanvas: false,
            props: { projectTitle: 'Reforma Cozinha + Sala', clientName: 'Apartamento 302', coverImage: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop' },
            displayName: 'Capa',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-r2': {
            type: { resolvedName: 'ScopeNode' },
            isCanvas: false,
            props: {
                title: 'ESCOPO DA REFORMA',
                items: [
                    { id: '1', nome: 'Projeto de Interiores', descricao: 'Marcenaria, Marmoraria e Gesso.' },
                    { id: '2', nome: 'Plantas Técnicas', descricao: 'Pontos Elétricos e Hidráulicos novos.' }
                ]
            },
            displayName: 'Escopo',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-r3': {
            type: { resolvedName: 'InvestmentNode' },
            isCanvas: false,
            props: {
                title: 'INVESTIMENTO',
                items: [{ id: '1', nome: 'Projeto de Reforma', preco: 5000 }],
                paymentConditions: '2x de R$ 2.500'
            },
            displayName: 'Investimento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        },
        'node-r4': {
            type: { resolvedName: 'ClosingNode' },
            isCanvas: false,
            props: { title: 'Pronto para reformar?', ctaText: 'Aceitar Proposta' },
            displayName: 'Fechamento',
            custom: {},
            parent: 'ROOT',
            hidden: false,
            nodes: [],
            linkedNodes: {}
        }
    }
}
