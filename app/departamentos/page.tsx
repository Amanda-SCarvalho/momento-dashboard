"use client"

import { useEffect,useState } from "react"
import Sidebar from "../components/layout/Sidebar"

export default function Departamentos() {

    const [dados,setDados] = useState<any[]>([])

    useEffect(() => {

        fetch("/api/departamentos")
            .then(res => res.json())
            .then(data => setDados(data))

    },[])

    return (
        <div className="flex min-h-screen bg-black text-white">

            <Sidebar />

            <main className="flex-1 p-10">

                <h1 className="text-3xl font-bold mb-8">
                    Departamentos
                </h1>

                <div className="grid gap-4">

                    {dados.map((dep:any,index:number) => (

                        <div
                            key={index}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
                        >

                            <h2 className="text-xl font-semibold">
                                {dep.departamento_nome}
                            </h2>

                        </div>

                    ))}

                </div>

            </main>

        </div>
    )
}