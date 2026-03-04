"use client"

import { useState, useEffect } from "react"
import { Loader2, MessageCircle, CheckCircle } from "lucide-react"
import { createClient } from "@supabase/supabase-js"
import { LiveProposalRenderer } from "@/components/live-proposal-renderer"
import { PropostaData } from "@/store/use-proposal-store"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default function ProposalSimulationPage({ params }: { params: { slug: string } }) {
    const [mounted, setMounted] = useState(false)
    const [proposal, setProposal] = useState<{ id: string, content: PropostaData, status: string } | null>(null)
    const [loading, setLoading] = useState(true)

    const slug = params?.slug

    useEffect(() => {
        setMounted(true)

        const fetchProposal = async () => {
            if (!slug) return;
            try {
                // Fetch the proposal data from Supabase DB using the slug (or ID)
                const { data, error } = await supabase
                    .from('proposals')
                    .select('*')
                    .eq('id', slug)
                    .single()

                if (data) {
                    setProposal(data)
                    // Simple basic tracking view
                    supabase.from('proposal_views').insert({ proposal_id: data.id }).then();
                    // Increment master counter safely
                    supabase.rpc('increment_proposal_views', { prop_id: data.id }).then();
                }
            } catch (err) {
                console.error("Error fetching proposal:", err)
            } finally {
                setLoading(false)
            }
        }

        fetchProposal()
    }, [slug])

    const handleAccept = async () => {
        if (!proposal) return;
        await supabase.from('proposals').update({ status: 'accepted' }).eq('id', proposal.id)
        // Opcional: Acionar webhook, mandar email etc via Supabase Edge Function...
    }

    if (!mounted) return null

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD]">
                <Loader2 className="w-8 h-8 animate-spin text-black/20" />
            </div>
        )
    }

    if (!proposal || !proposal.content) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFDFD]">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Proposta não encontrada</h1>
                <p className="text-black/50">Este link pode ter expirado ou estar incorreto.</p>
            </div>
        )
    }

    // A Content da proposal agora obedece rigorosamente ao schema "PropostaData"
    return (
        <div className="relative pb-24">
            <LiveProposalRenderer
                data={proposal.content as PropostaData}
                isAccepted={proposal.status === 'accepted'}
                onAccept={handleAccept}
                isInteractive={true}
            />

            {/* Sticky Footer Menu */}
            <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-black/5 p-4 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                    <div className="flex-1 hidden sm:block">
                        <p className="text-xs font-bold text-black/40 uppercase tracking-widest">Ação Necessária</p>
                        <p className="text-sm font-medium text-black">Aguardando Aprovação</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <a
                            href="https://wa.me/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black/5 hover:bg-black/10 text-black text-sm font-bold tracking-tight transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            <span>Dúvidas?</span>
                        </a>

                        {proposal.status !== 'accepted' ? (
                            <button
                                onClick={handleAccept}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white text-sm font-bold tracking-tight shadow-lg shadow-[#FF4D00]/20 transition-all hover:scale-105 active:scale-95"
                            >
                                <CheckCircle className="w-4 h-4" />
                                <span>Aprovar Proposta</span>
                            </button>
                        ) : (
                            <div className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-emerald-500 text-white text-sm font-bold tracking-tight shadow-lg shadow-emerald-500/20">
                                <CheckCircle className="w-4 h-4" />
                                <span>Proposta Aprovada</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
