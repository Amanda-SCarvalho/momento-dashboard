"use client"

import { useEffect, useState } from "react"
import Sidebar from "../components/layout/Sidebar"
import {
    Search,
    Plus,
    Trash2,
    Pencil
} from "lucide-react"

export default function Funcionarios() {

    const [funcionarios, setFuncionarios] = useState<any[]>([])
    const [busca, setBusca] = useState("")

    async function carregarFuncionarios() {

        const res = await fetch("/api/funcionarios")
        const data = await res.json()

        if (Array.isArray(data)) {
            setFuncionarios(data)
        }

    }

    useEffect(() => {
        carregarFuncionarios()
    }, [])

    async function deletarFuncionario(id: number) {

        const confirmar = confirm("Deseja deletar este funcionário?")

        if (!confirmar) return

        await fetch(`/api/funcionarios/${id}`, {
            method: "DELETE"
        })

        carregarFuncionarios()
    }

    const funcionariosFiltrados = funcionarios.filter((funcionario: any) => {

        const texto = `
            ${funcionario.primeiro_nome}
            ${funcionario.sobrenome}
            ${funcionario.email}
        `.toLowerCase()

        return texto.includes(busca.toLowerCase())
    })

    return (

        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10 overflow-x-hidden">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

                    <div>

                        <h1 className="text-4xl font-bold">
                            Funcionários
                        </h1>

                        <p className="text-zinc-500 mt-2">
                            Gerenciamento completo de funcionários
                        </p>

                    </div>

                    <button
                        className="
                            flex
                            items-center
                            gap-2
                            bg-white
                            text-black
                            px-5
                            py-3
                            rounded-2xl
                            font-medium
                            hover:bg-zinc-200
                            transition
                        "
                    >
                        <Plus size={18} />
                        Novo Funcionário
                    </button>

                </div>

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        bg-zinc-950
                        border
                        border-zinc-800
                        rounded-2xl
                        px-4
                        py-3
                        mb-8
                    "
                >

                    <Search size={18} className="text-zinc-500" />

                    <input
                        type="text"
                        placeholder="Buscar funcionário..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className="
                            bg-transparent
                            outline-none
                            w-full
                            text-white
                            placeholder:text-zinc-500
                        "
                    />

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Total Funcionários
                        </p>

                        <h2 className="text-3xl font-bold">
                            {funcionarios.length}
                        </h2>

                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Média Salarial
                        </p>

                        <h2 className="text-3xl font-bold">

                            R$ {

                                (
                                    funcionarios.reduce(
                                        (acc: number, f: any) =>
                                            acc + Number(f.salario),
                                        0
                                    ) / funcionarios.length

                                ).toFixed(2)

                            }

                        </h2>

                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

                        <p className="text-zinc-500 mb-2">
                            Folha Salarial
                        </p>

                        <h2 className="text-3xl font-bold">

                            R$ {

                                funcionarios.reduce(
                                    (acc: number, f: any) =>
                                        acc + Number(f.salario),
                                    0
                                ).toFixed(2)

                            }

                        </h2>

                    </div>

                </div>

                <div
                    className="
                        overflow-x-auto
                        rounded-3xl
                        border
                        border-zinc-800
                        bg-zinc-950
                    "
                >

                    <table className="w-full">

                        <thead className="bg-zinc-900">

                            <tr>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Funcionário
                                </th>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Departamento
                                </th>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Cargo
                                </th>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Salário
                                </th>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Contratação
                                </th>

                                <th className="text-left p-5 text-zinc-400 font-medium">
                                    Ações
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {funcionariosFiltrados.map((funcionario: any) => (

                                <tr
                                    key={funcionario.funcionario_id}
                                    className="
                border-t
                border-zinc-800
                hover:bg-zinc-900/40
                transition
            "
                                >

                                    <td className="p-5">

                                        <div className="flex items-center gap-4">

                                            <div
                                                className="
                            w-12
                            h-12
                            rounded-full
                            bg-zinc-800
                            flex
                            items-center
                            justify-center
                            font-bold
                        "
                                            >
                                                {funcionario.primeiro_nome?.charAt(0)}
                                            </div>

                                            <div>

                                                <h2 className="font-medium">
                                                    {funcionario.primeiro_nome}{" "}
                                                    {funcionario.sobrenome}
                                                </h2>

                                                <p className="text-sm text-zinc-500">
                                                    {funcionario.email}
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="p-5 text-zinc-300">
                                        {funcionario.departamento_nome}
                                    </td>

                                    <td className="p-5 text-zinc-300">
                                        {funcionario.cargo_nome}
                                    </td>

                                    <td className="p-5 font-medium">
                                        R$ {Number(funcionario.salario).toLocaleString()}
                                    </td>

                                    <td className="p-5 text-zinc-400">

                                        {new Date(
                                            funcionario.data_contratacao
                                        ).toLocaleDateString("pt-BR")}

                                    </td>

                                    <td className="p-5">

                                        <div className="flex gap-3">

                                            <button
                                                className="
                            p-2
                            rounded-xl
                            bg-zinc-900
                            hover:bg-zinc-800
                            transition
                        "
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    deletarFuncionario(
                                                        funcionario.funcionario_id
                                                    )
                                                }
                                                className="
                            p-2
                            rounded-xl
                            bg-zinc-900
                            hover:bg-red-500/20
                            hover:text-red-400
                            transition
                        "
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </main>

        </div>

    )
}