"use client"

import { useEffect, useState } from "react"

import Sidebar from "../components/layout/Sidebar"

import DepartamentosChart from "../components/charts/DepartamentosChart"

export default function Departamentos() {

    const [dados, setDados] = useState<any[]>([])

    useEffect(() => {

        fetch("/api/departamentos")
            .then(res => res.json())
            .then(data => setDados(data))

    }, [])

    return (

        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10 overflow-y-auto">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold">
                        Departamentos
                    </h1>

                    <p className="text-zinc-400 mt-2">
                        Gestão organizacional da empresa
                    </p>

                </div>

                {/* GRAFICO */}

                <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 mb-10">

                    <h2 className="text-2xl font-semibold mb-6">
                        Funcionários por Departamento
                    </h2>

                    <DepartamentosChart data={dados} />

                </section>

                {/* CARDS */}

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {dados.map((dep: any) => (

                        <div
                            key={dep.departamento_id}
                            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 transition"
                        >

                            <div className="mb-5">

                                <h2 className="text-2xl font-semibold">
                                    {dep.departamento_nome}
                                </h2>

                                <p className="text-zinc-500 mt-1">
                                    {dep.escritorio_nome}
                                </p>

                            </div>

                            <div className="space-y-4">

                                <div className="flex justify-between">

                                    <span className="text-zinc-400">
                                        Funcionários
                                    </span>

                                    <strong>
                                        {dep.total_funcionarios}
                                    </strong>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-zinc-400">
                                        Média Salarial
                                    </span>

                                    <strong>
                                        R$ {dep.media_salarial}
                                    </strong>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-zinc-400">
                                        Folha Salarial
                                    </span>

                                    <strong>
                                        R$ {dep.folha_salarial}
                                    </strong>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </main>

        </div>
    )
}