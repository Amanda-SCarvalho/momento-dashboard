"use client"

import { useEffect, useState } from "react"

import Sidebar from "../components/layout/Sidebar"

import VendasChart from "../components/charts/VendasChart"

export default function Vendas() {

    const [vendas, setVendas] = useState<any[]>([])

    useEffect(() => {

        fetch("/api/vendas")
            .then(res => res.json())
            .then(data => {

                if (Array.isArray(data)) {
                    setVendas(data)
                }

            })

    }, [])

    const faturamento = vendas.reduce(

        (acc: number, v: any) =>
            acc + Number(v.valor_total),

        0

    )

    const quantidadeTotal = vendas.reduce(

        (acc: number, v: any) =>
            acc + Number(v.quantidade_vendida),

        0

    )

    return (

        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10 overflow-y-auto">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold">
                        Vendas
                    </h1>

                    <p className="text-zinc-500 mt-2">
                        Histórico completo de vendas
                    </p>

                </div>

                {/* CARDS */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Total de Vendas
                        </p>

                        <h2 className="text-3xl font-bold">
                            {vendas.length}
                        </h2>

                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Produtos Vendidos
                        </p>

                        <h2 className="text-3xl font-bold">
                            {quantidadeTotal}
                        </h2>

                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Faturamento
                        </p>

                        <h2 className="text-3xl font-bold">
                            R$ {faturamento.toFixed(2)}
                        </h2>

                    </div>

                </div>

                {/* GRAFICO */}

                <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                    <h2 className="text-2xl font-bold mb-6">
                        Receita por Produto
                    </h2>

                <VendasChart data={vendas} />

            </section>

            {/* TABELA */}

            <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-950">

                <table className="w-full">

                    <thead className="bg-zinc-900">

                        <tr>

                            <th className="text-left p-5">
                                Produto
                            </th>

                            <th className="text-left p-5">
                                Vendedor
                            </th>

                            <th className="text-left p-5">
                                Quantidade
                            </th>

                            <th className="text-left p-5">
                                Valor Unitário
                            </th>

                            <th className="text-left p-5">
                                Valor Total
                            </th>

                            <th className="text-left p-5">
                                Data
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {vendas.map((venda: any) => (

                            <tr
                                key={venda.venda_id}
                                className="
                                        border-t
                                        border-zinc-800
                                        hover:bg-zinc-900/40
                                    "
                            >

                                <td className="p-5 font-medium">
                                    {venda.produto}
                                </td>

                                <td className="p-5 text-zinc-300">
                                    {venda.vendedor}
                                </td>

                                <td className="p-5">
                                    {venda.quantidade_vendida}
                                </td>

                                <td className="p-5">
                                    R$ {Number(
                                        venda.produto_price
                                    ).toFixed(2)}
                                </td>

                                <td className="p-5 font-semibold">
                                    R$ {Number(
                                        venda.valor_total
                                    ).toFixed(2)}
                                </td>

                                <td className="p-5 text-zinc-400">

                                    {new Date(
                                        venda.venda_data
                                    ).toLocaleDateString("pt-BR")}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </main>

        </div >
    )
}