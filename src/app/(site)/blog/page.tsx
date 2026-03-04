import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { getAllPostsMeta, blogClusters, getPostsByCluster } from "@/lib/blog-data"
import { ArrowRight, FileText, Building2, Cpu, Megaphone, Crown } from "lucide-react"

export const metadata: Metadata = {
    title: "Blog | ArqClose — Conteúdo para Arquitetos",
    description: "Artigos, guias e estratégias para arquitetos que querem fechar mais projetos, gerenciar melhor e crescer com tecnologia.",
}

const clusterIcons: Record<string, React.ElementType> = {
    FileText, Building2, Cpu, Megaphone,
}

export default function BlogPage() {
    const allPosts = getAllPostsMeta()
    const pillars = allPosts.filter((p) => p.type === "pillar")
    const recent = allPosts.slice(0, 8)

    return (
        <div className="max-w-6xl mx-auto px-6">
            {/* Hero */}
            <section className="pt-12 pb-16">
                <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs tracking-widest text-black/40 uppercase">
                        conteúdo / blog.arqclose
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[#FF4D00] animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                    Blog para{" "}
                    <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF1F00)] italic font-serif">
                        Arquitetos.
                    </span>
                </h1>
                <p className="text-lg text-black/60 font-medium max-w-2xl">
                    Propostas, gestão, tecnologia e marketing — tudo que você precisa para fechar mais projetos e escalar seu escritório.
                </p>
            </section>

            {/* SILO Clusters */}
            <section className="mb-20">
                <h2 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-6 font-mono">
                    Temas Principais
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {blogClusters.map((cluster) => {
                        const Icon = clusterIcons[cluster.icon] || FileText
                        const posts = getPostsByCluster(cluster.id)
                        return (
                            <Link
                                key={cluster.id}
                                href={`/blog/${cluster.pillarSlug}`}
                                className="group p-6 bg-white border border-black/[0.08] rounded-2xl hover:shadow-xl hover:shadow-black/[0.05] hover:border-black/15 transition-all duration-500"
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                                    style={{ backgroundColor: `${cluster.color}15`, border: `1px solid ${cluster.color}30` }}
                                >
                                    <Icon className="w-5 h-5" style={{ color: cluster.color }} />
                                </div>
                                <h3 className="font-bold text-sm tracking-tight mb-1 group-hover:text-[#FF4D00] transition-colors">
                                    {cluster.name}
                                </h3>
                                <p className="text-xs text-black/50 leading-relaxed mb-3">
                                    {cluster.description}
                                </p>
                                <div className="flex items-center gap-1.5 text-[11px] font-bold text-black/30 uppercase tracking-wider">
                                    <Crown className="w-3 h-3" />
                                    <span>1 guia + {posts.length - 1} artigos</span>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* Pillar Posts */}
            <section className="mb-20">
                <h2 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-6 font-mono">
                    Guias Completos (Pillar Content)
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {pillars.map((post) => {
                        const cluster = blogClusters.find((c) => c.id === post.cluster)
                        return (
                            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                                <div className="bg-white border border-black/[0.08] rounded-[1.5rem] overflow-hidden hover:shadow-xl hover:shadow-black/[0.06] hover:border-black/15 transition-all duration-500">
                                    <div className="h-48 relative overflow-hidden">
                                        <Image
                                            src={post.cover}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                        <div className="absolute top-4 left-4">
                                            <span
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-white/90 backdrop-blur-md"
                                                style={{ color: cluster?.color }}
                                            >
                                                <Crown className="w-3 h-3" />
                                                Guia Completo
                                            </span>
                                        </div>
                                        <div className="absolute bottom-4 right-4">
                                            <span className="text-[11px] font-mono text-white/70 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full">
                                                {post.readTime}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[10px] font-bold tracking-widest uppercase font-mono" style={{ color: cluster?.color }}>
                                                {cluster?.name}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-lg tracking-tight mb-2 group-hover:text-[#FF4D00] transition-colors leading-snug">
                                            {post.title}
                                        </h3>
                                        <p className="text-sm text-black/50 leading-relaxed line-clamp-2">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center gap-2 mt-4 text-xs font-bold text-black/40">
                                            <span>{post.publishedAt}</span>
                                            <span>·</span>
                                            <span>{post.tags.slice(0, 3).join(", ")}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* All Recent Posts */}
            <section className="mb-20">
                <h2 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-6 font-mono">
                    Artigos Recentes
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {recent.filter((p) => p.type === "satellite").map((post) => {
                        const cluster = blogClusters.find((c) => c.id === post.cluster)
                        return (
                            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                                <div className="bg-white border border-black/[0.08] rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-black/[0.04] hover:border-black/15 transition-all duration-500 h-full">
                                    <div className="h-36 relative overflow-hidden">
                                        <Image
                                            src={post.cover}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                                        <div className="absolute top-3 left-3">
                                            <span
                                                className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md"
                                                style={{ color: cluster?.color }}
                                            >
                                                {cluster?.name}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-5 pt-3">
                                        <h3 className="font-bold text-sm tracking-tight mb-1.5 group-hover:text-[#FF4D00] transition-colors leading-snug">
                                            {post.title}
                                        </h3>
                                        <p className="text-xs text-black/50 leading-relaxed line-clamp-2 mb-3">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-mono text-black/30">{post.readTime}</span>
                                            <ArrowRight className="w-3.5 h-3.5 text-black/20 group-hover:text-[#FF4D00] transition-colors" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="mb-20">
                <div className="bg-black rounded-[2rem] p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 0.5px, transparent 0.5px), linear-gradient(90deg, #fff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white tracking-tight mb-3">
                            Pronto para criar propostas que{" "}
                            <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#FF4D00,#FF8C00)] italic font-serif">fecham?</span>
                        </h2>
                        <p className="text-white/50 mb-8 max-w-lg mx-auto">
                            Teste o ArqClose gratuitamente por 30 dias. Sem cartão de crédito. Sem compromisso.
                        </p>
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF4D00] text-white rounded-full font-bold text-sm tracking-wide hover:bg-[#FF6600] transition-colors shadow-xl shadow-[#FF4D00]/20"
                        >
                            Começar Teste Grátis de 30 Dias
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
