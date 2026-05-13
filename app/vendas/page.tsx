"use client"

import { useEffect,useState } from "react"
import Sidebar from "../components/layout/Sidebar"
import Table from "../components/ui/Table"

export default function Vendas() {

    const [vendas,setVendas] = useState<any[]>([])

    useEffect(() => {

        fetch("/api/vendas")
            .then(res => res.json())
            .then(data => {

                if(Array.isArray(data)) {
                    setVendas(data)
                }

            })

    },[])

    return (
        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10 overflow-hidden">

                <div className="flex items-center justify-between mb-10">

                    <div>

                        <h1 className="text-4xl font-bold">
                            Vendas
                        </h1>

                        <p className="text-zinc-500 mt-2">
                            Histórico completo de vendas
                        </p>

                    </div>

                </div>

                <Table
                    headers={[
                        "ID",
                        "Produto",
                        "Vendedor",
                        "Quantidade",
                        "Valor",
                        "Data"
                    ]}
                    data={vendas}
                />

            </main>

        </div>
    )
}