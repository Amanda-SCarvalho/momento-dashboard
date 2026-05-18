"use client"

import Link from "next/link"

import {
    Users,
    Building2,
    ShoppingCart,
    Package
} from "lucide-react"

export default function Home() {

    return (

        <main className="min-h-screen bg-black text-white overflow-hidden">

            {/* BACKGROUND SUAVE */}

            <div
                className="
                    absolute
                    top-0
                    left-0
                    w-[420px]
                    h-[420px]
                    bg-[#4338ca]/10
                    blur-[120px]
                    rounded-full
                "
            />

            <section className="relative max-w-7xl mx-auto px-6 py-24">

                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* HERO */}

                    <div>

                        <span
                            className="
                                text-[#818cf8]
                                uppercase
                                tracking-[0.25em]
                                text-sm
                                font-medium
                            "
                        >
                            Sistema Corporativo
                        </span>

                        <h1
                            className="
                                text-6xl
                                lg:text-7xl
                                font-black
                                leading-tight
                                mt-6
                            "
                        >

                            Momento

                            <span className="block text-[#4338ca]">
                                Dashboard
                            </span>

                        </h1>

                        <p
                            className="
                                text-zinc-400
                                text-xl
                                mt-8
                                leading-relaxed
                                max-w-xl
                            "
                        >

                            Plataforma administrativa inteligente para
                            gerenciamento de funcionários, departamentos,
                            vendas e operações empresariais.

                        </p>

                        {/* BOTÕES */}

                        <div className="flex flex-wrap gap-4 mt-12">

                            <Link
                                href="/dashboard"
                                className="
                                    bg-[#4338ca]
                                    px-8
                                    py-4
                                    rounded-2xl
                                    font-semibold
                                    hover:bg-[#4f46e5]
                                    transition
                                "
                            >
                                Entrar no Dashboard
                            </Link>

                            <Link
                                href="/funcionarios"
                                className="
                                    border
                                    border-zinc-800
                                    bg-zinc-950
                                    px-8
                                    py-4
                                    rounded-2xl
                                    hover:bg-zinc-900
                                    transition
                                "
                            >
                                Ver Funcionários
                            </Link>

                        </div>

                    </div>

                    {/* CARDS */}

                    <div className="grid grid-cols-2 gap-6">

                        {/* CARD */}

                        <div
                            className="
                                bg-zinc-950
                                border
                                border-zinc-800
                                rounded-3xl
                                p-7
                                hover:border-[#4338ca]/40
                                transition
                            "
                        >

                            <div className="flex items-center justify-between">

                                <p className="text-zinc-400">
                                    Funcionários
                                </p>

                                <Users className="text-[#6366f1]" />

                            </div>

                            <h2 className="text-5xl font-black mt-6">
                                42
                            </h2>

                        </div>

                        {/* CARD */}

                        <div
                            className="
                                bg-zinc-950
                                border
                                border-zinc-800
                                rounded-3xl
                                p-7
                                hover:border-[#4338ca]/40
                                transition
                            "
                        >

                            <div className="flex items-center justify-between">

                                <p className="text-zinc-400">
                                    Departamentos
                                </p>

                                <Building2 className="text-[#6366f1]" />

                            </div>

                            <h2 className="text-5xl font-black mt-6">
                                6
                            </h2>

                        </div>

                        {/* CARD */}

                        <div
                            className="
                                bg-zinc-950
                                border
                                border-zinc-800
                                rounded-3xl
                                p-7
                                hover:border-[#4338ca]/40
                                transition
                            "
                        >

                            <div className="flex items-center justify-between">

                                <p className="text-zinc-400">
                                    Vendas
                                </p>

                                <ShoppingCart className="text-[#6366f1]" />

                            </div>

                            <h2 className="text-5xl font-black mt-6">
                                120
                            </h2>

                        </div>

                        {/* CARD */}

                        <div
                            className="
                                bg-zinc-950
                                border
                                border-zinc-800
                                rounded-3xl
                                p-7
                                hover:border-[#4338ca]/40
                                transition
                            "
                        >

                            <div className="flex items-center justify-between">

                                <p className="text-zinc-400">
                                    Produtos
                                </p>

                                <Package className="text-[#6366f1]" />

                            </div>

                            <h2 className="text-5xl font-black mt-6">
                                18
                            </h2>

                        </div>

                    </div>

                </div>

            </section>

        </main>

    )
}