"use client"

import Link from "next/link"
import {
    LayoutDashboard,
    Users,
    Building2,
    ShoppingCart
} from "lucide-react"

export default function Sidebar() {

    return (
        <aside
            className="
                w-72
                min-h-screen
                bg-zinc-950
                border-r
                border-zinc-800
                p-8
                flex
                flex-col
                shrink-0
            "
        >

            <h1 className="text-3xl font-bold mb-12">
                Momento
            </h1>

            <nav className="flex flex-col gap-3">

                <Link
                    href="/"
                    className="
                        flex
                        items-center
                        gap-3
                        p-4
                        rounded-2xl
                        hover:bg-zinc-900
                        transition
                    "
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </Link>

                <Link
                    href="/funcionarios"
                    className="
                        flex
                        items-center
                        gap-3
                        p-4
                        rounded-2xl
                        hover:bg-zinc-900
                        transition
                    "
                >
                    <Users size={20} />
                    Funcionários
                </Link>

                <Link
                    href="/departamentos"
                    className="
                        flex
                        items-center
                        gap-3
                        p-4
                        rounded-2xl
                        hover:bg-zinc-900
                        transition
                    "
                >
                    <Building2 size={20} />
                    Departamentos
                </Link>

                <Link
                    href="/vendas"
                    className="
                        flex
                        items-center
                        gap-3
                        p-4
                        rounded-2xl
                        hover:bg-zinc-900
                        transition
                    "
                >
                    <ShoppingCart size={20} />
                    Vendas
                </Link>

            </nav>

        </aside>
    )
}