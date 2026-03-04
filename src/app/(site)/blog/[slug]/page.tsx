import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getAllSlugs, getPostBySlug, getRelatedPosts, getClusterForPost, blogClusters, getPostsByCluster } from "@/lib/blog-data"
import { ArrowLeft, ArrowRight, Clock, Tag, Crown, ChevronRight } from "lucide-react"

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    const slugs = getAllSlugs()
    return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const post = await getPostBySlug(slug)
    if (!post) return { title: "Post não encontrado | ArqClose" }

    return {
        title: post.seo?.metaTitle || `${post.title} | ArqClose Blog`,
        description: post.seo?.metaDescription || post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.cover],
            type: "article",
            publishedTime: post.publishedAt,
        },
    }
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const post = await getPostBySlug(slug)
    if (!post) notFound()

    const cluster = getClusterForPost(post)
    const relatedPosts = getRelatedPosts(post)
    const clusterPosts = cluster ? getPostsByCluster(cluster.id).filter((p) => p.slug !== post.slug) : []

    return (
        <div className="max-w-6xl mx-auto px-6">
            {/* Breadcrumb */}
            <nav className="pt-8 mb-8 flex items-center gap-2 text-xs text-black/40 font-mono tracking-wider">
                <Link href="/blog" className="hover:text-black transition-colors">Blog</Link>
                <ChevronRight className="w-3 h-3" />
                {cluster && (
                    <>
                        <Link href={`/blog/${cluster.pillarSlug}`} className="hover:text-black transition-colors" style={{ color: cluster.color }}>
                            {cluster.name}
                        </Link>
                        <ChevronRight className="w-3 h-3" />
                    </>
                )}
                <span className="text-black/60 truncate max-w-[200px]">{post.title}</span>
            </nav>

            <div className="grid lg:grid-cols-[1fr_300px] gap-12">
                {/* Main Content */}
                <article>
                    {/* Header */}
                    <header className="mb-10">
                        <div className="flex items-center gap-3 mb-4">
                            {post.type === "pillar" && (
                                <span
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase"
                                    style={{ backgroundColor: `${cluster?.color}15`, color: cluster?.color, border: `1px solid ${cluster?.color}30` }}
                                >
                                    <Crown className="w-3 h-3" />
                                    Guia Completo
                                </span>
                            )}
                            <span
                                className="inline-flex px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase"
                                style={{ backgroundColor: `${cluster?.color}10`, color: cluster?.color }}
                            >
                                {cluster?.name}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight mb-4">
                            {post.title}
                        </h1>

                        <p className="text-lg text-black/50 leading-relaxed mb-6">
                            {post.excerpt}
                        </p>

                        <div className="flex items-center gap-6 border-t border-b border-black/[0.06] py-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-black/[0.06] flex items-center justify-center text-sm font-bold text-black/50">
                                    {post.author.name.split(" ").map((n) => n[0]).join("")}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-black">{post.author.name}</p>
                                    <p className="text-[11px] text-black/40 font-mono">{post.author.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-black/40">
                                <Clock className="w-3 h-3" />
                                {post.readTime}
                            </div>
                            <div suppressHydrationWarning className="text-xs text-black/40 font-mono">
                                {new Date(post.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}
                            </div>
                        </div>
                    </header>

                    {/* Cover Image */}
                    <div className="mb-10 rounded-2xl overflow-hidden relative h-[300px] md:h-[400px]">
                        <Image
                            src={post.cover}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Article Content */}
                    <div
                        className="prose prose-lg max-w-none
              prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-black
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:border-black/[0.06] prose-h2:pb-3
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-black/70 prose-p:leading-relaxed prose-p:text-base
              prose-a:text-[#FF4D00] prose-a:font-bold prose-a:no-underline hover:prose-a:underline
              prose-strong:text-black prose-strong:font-bold
              prose-ul:text-black/70 prose-li:text-black/70
              prose-blockquote:border-l-[#FF4D00] prose-blockquote:bg-[#FF4D00]/[0.03] prose-blockquote:rounded-r-xl prose-blockquote:py-1 prose-blockquote:text-sm prose-blockquote:text-black/60
              prose-table:text-sm
              prose-th:bg-black/[0.04] prose-th:text-black/70 prose-th:font-bold prose-th:text-xs prose-th:uppercase prose-th:tracking-widest
              prose-td:text-black/60
            "
                        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                    />

                    {/* CTA Banner */}
                    <div className="mt-16 bg-gradient-to-br from-black to-black/95 rounded-2xl p-8 md:p-10 text-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 0.5px, transparent 0.5px), linear-gradient(90deg, #fff 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                                Crie propostas interativas que{" "}
                                <span className="text-[#FF4D00] italic font-serif">fecham projetos.</span>
                            </h3>
                            <p className="text-white/40 text-sm mb-6 max-w-lg mx-auto">
                                Teste o ArqClose gratuitamente por 30 dias. Propostas com tracking, heatmaps e aprovação digital.
                            </p>
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FF4D00] text-white rounded-full font-bold text-sm tracking-wide hover:bg-[#FF6600] transition-colors shadow-xl shadow-[#FF4D00]/20"
                            >
                                Teste Grátis 30 Dias
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <p className="text-[11px] text-white/20 mt-3 font-mono">Sem cartão de crédito · Cancele quando quiser</p>
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="mt-10 flex items-center gap-2 flex-wrap">
                        <Tag className="w-3.5 h-3.5 text-black/20" />
                        {post.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-black/[0.04] rounded-full text-[11px] font-bold text-black/40 tracking-wider uppercase">
                                {tag}
                            </span>
                        ))}
                    </div>
                </article>

                {/* Sidebar */}
                <aside className="hidden lg:block">
                    <div className="sticky top-28 space-y-6">
                        {/* Cluster Navigation */}
                        {cluster && (
                            <div className="p-5 bg-white border border-black/[0.08] rounded-2xl">
                                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 font-mono" style={{ color: cluster.color }}>
                                    {cluster.name}
                                </h4>
                                <div className="space-y-2">
                                    {getPostsByCluster(cluster.id).map((p) => (
                                        <Link
                                            key={p.slug}
                                            href={`/blog/${p.slug}`}
                                            className={`block px-3 py-2 rounded-lg text-xs font-medium transition-all ${p.slug === post.slug
                                                ? "bg-black text-white"
                                                : "text-black/50 hover:text-black hover:bg-black/[0.04]"
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                {p.type === "pillar" && <Crown className="w-3 h-3 flex-shrink-0" />}
                                                <span className="line-clamp-2 leading-snug">{p.title}</span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Related Posts */}
                        {relatedPosts.length > 0 && (
                            <div className="p-5 bg-white border border-black/[0.08] rounded-2xl">
                                <h4 className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase mb-4 font-mono">
                                    Artigos Relacionados
                                </h4>
                                <div className="space-y-3">
                                    {relatedPosts.map((rp) => (
                                        <Link key={rp.slug} href={`/blog/${rp.slug}`} className="block group">
                                            <h5 className="text-xs font-bold text-black/70 group-hover:text-[#FF4D00] transition-colors line-clamp-2 leading-snug mb-1">
                                                {rp.title}
                                            </h5>
                                            <p className="text-[11px] text-black/30 font-mono">{rp.readTime}</p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* CTA Sidebar */}
                        <div className="p-5 bg-black rounded-2xl text-center">
                            <p className="text-xs text-white/50 mb-3 leading-relaxed">
                                Crie sua primeira proposta interativa gratuitamente.
                            </p>
                            <Link
                                href="/login"
                                className="block w-full py-2.5 bg-[#FF4D00] text-white rounded-xl text-xs font-bold tracking-wide hover:bg-[#FF6600] transition-colors"
                            >
                                Teste Grátis 30 Dias →
                            </Link>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Back to Blog */}
            <div className="mt-16 mb-10">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-black/40 hover:text-black transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Voltar ao Blog
                </Link>
            </div>
        </div>
    )
}
