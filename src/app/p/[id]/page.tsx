import { createClient } from "@supabase/supabase-js"
import { notFound } from "next/navigation"
import ProposalViewer from "./ProposalViewer"

export const dynamic = "force-dynamic"
export const revalidate = 0

async function getProposal(id: string) {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
    )

    const { data, error } = await supabase
        .from("proposals")
        .select("*")
        .eq("id", id)
        .single()

    if (error || !data) return null

    // Track view
    await supabase.from("proposal_views").insert({
        proposal_id: id,
    })

    // Increment view count
    await supabase
        .from("proposals")
        .update({ view_count: (data.view_count || 0) + 1 })
        .eq("id", id)

    return data
}

export default async function PublicProposalPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const proposal = await getProposal(id)

    if (!proposal) {
        notFound()
    }

    const builderState = proposal.content?.builderState

    if (!builderState) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD]">
                <div className="text-center max-w-md mx-auto p-8">
                    <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl">📄</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight mb-2">Proposta em Rascunho</h1>
                    <p className="text-black/50 text-sm">
                        Esta proposta ainda está sendo preparada pelo arquiteto. Volte em breve!
                    </p>
                </div>
            </div>
        )
    }

    return <ProposalViewer proposal={proposal} builderState={builderState} />
}
