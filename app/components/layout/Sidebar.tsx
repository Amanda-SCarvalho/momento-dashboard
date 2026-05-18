"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
    LayoutDashboard,
    Users,
    Building2,
    ShoppingCart
} from "lucide-react"

export default function Sidebar() {

    const pathname = usePathname()

    const links = [
        {
            href: "/",
            label: "Dashboard",
            icon: LayoutDashboard
        },
        {
            href: "/funcionarios",
            label: "Funcionários",
            icon: Users
        },
        {
            href: "/departamentos",
            label: "Departamentos",
            icon: Building2
        },
        {
            href: "/vendas",
            label: "Vendas",
            icon: ShoppingCart
        }
    ]

    return (

        <aside
            className="
                w-72
                min-h-screen
                bg-zinc-950/90
                backdrop-blur-md
                border-r
                border-zinc-800
                p-8
                flex
                flex-col
                shrink-0
            "
        >

            {/* LOGO */}

            <div className="mb-14">

                <h1 className="text-3xl font-bold tracking-tight">
                    Momento
                </h1>

                <p className="text-zinc-500 mt-2 text-sm">
                    Corporate Dashboard
                </p>

            </div>

            {/* MENU */}

            <nav className="flex flex-col gap-3">

                {links.map((link) => {

                    const Icon = link.icon

                    const ativo =
                        pathname === link.href

                    return (

                        <Link
                            key={link.href}
                            href={link.href}
                            className={`
                                flex
                                items-center
                                gap-4
                                px-4
                                py-3
                                rounded-2xl
                                transition-all
                                duration-200

                                ${
                                    ativo
                                    ? `
                                        bg-zinc-900
                                        border
                                        border-zinc-800
                                      `
                                    : `
                                        hover:bg-zinc-900/60
                                      `
                                }
                            `}
                        >

                            <div
                                className={`
                                    p-2
                                    rounded-xl

                                    ${
                                        ativo
                                        ? "bg-zinc-800 text-white"
                                        : "bg-zinc-900 text-zinc-400"
                                    }
                                `}
                            >

                                <Icon size={18} />

                            </div>

                            <span
                                className={`
                                    font-medium

                                    ${
                                        ativo
                                        ? "text-white"
                                        : "text-zinc-400"
                                    }
                                `}
                            >
                                {link.label}
                            </span>

                        </Link>

                    )

                })}

            </nav>

            {/* FOOTER */}

            <div className="mt-auto pt-10">

                <div
                    className="
                        bg-zinc-900/80
                        border
                        border-zinc-800
                        rounded-2xl
                        p-5
                    "
                >

                    <p className="text-sm text-zinc-500">
                        Sistema Corporativo
                    </p>

                    <h2 className="mt-2 font-semibold">
                        Momento Enterprise
                    </h2>

                </div>

            </div>

        </aside>

    )
}