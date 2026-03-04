import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Política de Privacidade | ArqClose",
    description: "Como o ArqClose protege e utiliza seus dados e o de seus clientes.",
}

export default function PrivacidadePage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Política de Privacidade</h1>
            <div className="prose prose-sm prose-black max-w-none opacity-70 leading-relaxed">
                <p className="mb-4">Última atualização: 28 de Fevereiro de 2025</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">1. Coleta de Dados</h2>
                <p>Coletamos informações pessoais quando você cria uma conta (nome, e-mail, telefone, empresa) e dados sobre como você utiliza a plataforma.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">2. Coletas de Seus Clientes</h2>
                <p>O ArqClose rastreia o engajamento dos seus clientes com as propostas interativas (data de abertura, tempo de leitura, seções visualizadas, cliques). Estes dados são fornecidos exclusivamente para você a fim de auxiliar no fechamento do seu projeto.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">3. Uso das Informações</h2>
                <p>Utilizamos seus dados para operar, manter e aprimorar nossas ferramentas, processar seus pagamentos e enviar comunicações importantes sobre a plataforma.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">4. Segurança de Dados</h2>
                <p>Implementamos medidas de segurança padrão do setor para proteger as informações em nosso sistema. No entanto, nenhum método de transmissão pela internet é 100% seguro.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">5. Cookies e Rastreamento</h2>
                <p>Usamos cookies para autenticação, segurança e para personalizar sua experiência. Você pode desativá-los nas configurações do navegador, mas algumas funções podem ser limitadas.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">6. Direitos do Usuário</h2>
                <p>Conforme a Lei Geral de Proteção de Dados (LGPD) no Brasil, você tem o direito de acessar, corrigir ou excluir suas informações pessoais a qualquer momento.</p>

                <h2 className="text-lg font-bold text-black mt-8 mb-4 uppercase tracking-widest text-[10px]">7. Contato</h2>
                <p>Dúvidas sobre privacidade? Envie um e-mail para <span className="font-bold text-black">privacidade@arqclose.com</span>.</p>
            </div>
        </div>
    )
}
