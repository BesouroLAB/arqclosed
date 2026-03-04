"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Shield, Mail, Lock, ArrowRight, Sparkles, User } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [fullName, setFullName] = useState("")

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    },
                },
            })

            if (error) throw error

            if (data.user) {
                alert("Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro.")
                router.push("/login")
            }
        } catch (error: any) {
            console.error("Erro ao registrar:", error)
            alert("Erro ao criar conta: " + (error.message || "Erro desconhecido"))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6 font-sans selection:bg-black selection:text-white">
            <div className="max-w-md w-full">
                {/* Logo Area */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center mb-12"
                >
                    <Link href="/">
                        <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-2xl mb-6 group cursor-pointer overflow-hidden relative">
                            <Sparkles className="w-6 h-6 text-white relative z-10" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-gradient-to-tr from-[#FF4D00] to-transparent opacity-40"
                            />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight text-black flex items-center gap-1">
                        ArqClosed<span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] mt-1" />
                    </h1>
                    <p className="text-sm text-black/40 font-medium mt-2">Crie sua conta para começar.</p>
                </motion.div>

                {/* Form Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white border-t-[1.5px] border-x-[1.5px] border-b-[3.5px] border-black rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-10"
                >
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-black/30 uppercase font-mono">auth.new_account</span>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Nome Completo</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20 group-focus-within:text-black transition-colors" />
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Seu Nome"
                                    className="w-full h-14 bg-black/[0.02] border border-black/5 rounded-2xl pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-black/20 focus:bg-white transition-all font-sans"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">E-mail Profissional</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20 group-focus-within:text-black transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="seu@arqclose.com"
                                    className="w-full h-14 bg-black/[0.02] border border-black/5 rounded-2xl pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-black/20 focus:bg-white transition-all font-sans"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Senha</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20 group-focus-within:text-black transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full h-14 bg-black/[0.02] border border-black/5 rounded-2xl pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-black/20 focus:bg-white transition-all font-sans"
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-14 rounded-full bg-black text-white font-bold tracking-tight text-xs hover:opacity-90 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-3 group"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Criar Conta ArqClosed
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-[11px] font-medium text-black/40">
                        Já tem uma conta?{" "}
                        <Link href="/login" className="text-black font-bold hover:underline">
                            Fazer login
                        </Link>
                    </p>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 flex flex-col items-center gap-4"
                >
                    <div className="flex items-center gap-2 text-black/20">
                        <Shield className="w-3 h-3" />
                        <span className="text-[9px] font-mono uppercase tracking-[0.2em]">Criptografia de ponta a ponta</span>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
