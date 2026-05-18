"use client"

import { useEffect, useState } from "react"
import Sidebar from "../components/layout/Sidebar"
import Card from "../components/ui/Card"
import VendasChart from "../components/charts/VendasChart"

export default function Dashboard() {

    const [dados, setDados] = useState<any>(null)

    useEffect(() => {

        fetch("/api/dashboard")
            .then(res => res.json())
            .then(data => {
                setDados(data)
            })

    }, [])

    if (!dados) {
        return (
            <div className="flex min-h-screen bg-black text-white">
                <Sidebar />
                <main className="flex-1 p-10">
                    <p className="text-zinc-400">
                        Carregando dashboard...
                    </p>
                </main>
            </div>
        )
    }

    return (
        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10 overflow-y-auto">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold">
                        Dashboard Momento
                    </h1>

                    <p className="text-zinc-400 mt-2">
                        Visão geral da empresa
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                    <Card
                        titulo="Funcionários"
                        valor={dados.funcionarios}
                    />

                    <Card
                        titulo="Departamentos"
                        valor={dados.departamentos}
                    />

                    <Card
                        titulo="Vendas"
                        valor={dados.vendas}
                    />

                    <Card
                        titulo="Faturamento"
                        valor={`R$ ${dados.faturamento}`}
                    />

                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <h2 className="text-xl font-semibold mb-6">
                            Últimos Funcionários
                        </h2>

                        <div className="space-y-4">

                            {dados.ultimosFuncionarios?.map((funcionario: any) => (

                                <div
                                    key={funcionario.funcionario_id}
                                    className="flex items-center justify-between border-b border-zinc-800 pb-4"
                                >

                                    <div>

                                        <h3 className="font-medium">
                                            {funcionario.primeiro_nome} {funcionario.sobrenome}
                                        </h3>

                                        <p className="text-sm text-zinc-500">
                                            {funcionario.email}
                                        </p>

                                    </div>

                                    <span className="text-zinc-400 text-sm">
                                        R$ {funcionario.salario}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </section>

                    <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <h2 className="text-xl font-semibold mb-6">
                            Resumo Geral
                        </h2>

                        <div className="space-y-5 text-zinc-300">

                            <div className="flex justify-between">
                                <span>Total de escritórios</span>
                                <strong>{dados.escritorios}</strong>
                            </div>

                            <div className="flex justify-between">
                                <span>Produtos cadastrados</span>
                                <strong>{dados.produtos}</strong>
                            </div>

                            <div className="flex justify-between">
                                <span>Média salarial</span>
                                <strong>R$ {dados.mediaSalarial}</strong>
                            </div>

                            <div className="flex justify-between">
                                <span>Maior salário</span>
                                <strong>R$ {dados.maiorSalario}</strong>
                            </div>

                        </div>

                    </section>

                </div>

            </main>

        </div>
    )
}