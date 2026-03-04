import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Termos de Uso | ArqClose",
    description: "Termos e condições de uso da plataforma ArqClose.",
}

export default function TermosPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Termos de Uso</h1>
            <div className="prose prose-sm prose-black max-w-none opacity-70 leading-relaxed">
                <p className="mb-4">Última atualização: 28 de Fevereiro de 2025</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">1. Aceitação dos Termos</h2>
                <p>Ao acessar e usar o ArqClose, você concorda em cumprir estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossa plataforma.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">2. Descrição do Serviço</h2>
                <p>O ArqClose é uma plataforma SaaS que permite a arquitetos e designers criarem propostas interativas, rastrearem o engajamento de clientes e gerenciarem o fechamento de projetos de arquitetura.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">3. Contas de Usuário</h2>
                <p>Para usar certas funcionalidades, você deve criar uma conta. Você é responsável por manter a confidencialidade de sua senha e por todas as atividades que ocorrem em sua conta.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">4. Pagamentos e Assinaturas</h2>
                <p>Oferecemos diferentes planos de assinatura. O pagamento é realizado antecipadamente em uma base mensal ou anual. Cancelamentos podem ser feitos a qualquer momento e entrarão em vigor ao final do período de cobrança atual.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">5. Propriedade Intelectual</h2>
                <p>Todo o conteúdo gerado pela plataforma (templates, design, código) é de propriedade exclusiva do ArqClose. O conteúdo que você insere em suas propostas permanece sendo sua propriedade intelectual.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">6. Limitação de Responsabilidade</h2>
                <p>O ArqClose não garante que o uso da plataforma resultará no fechamento de contratos específicos. Nossa ferramenta é um facilitador comercial.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">7. Alterações nos Termos</h2>
                <p>Reservamo-nos o direito de modificar estes termos a qualquer momento. Notificaremos os usuários sobre mudanças significativas via e-mail ou aviso na plataforma.</p>
            </div>
        </div>
    )
}
