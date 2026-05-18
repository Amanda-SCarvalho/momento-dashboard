"use client"

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip
} from "recharts"

export default function DepartamentosChart({ data }: any) {

    return (

        <div className="w-full h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

                <BarChart data={data}>

                    <XAxis dataKey="departamento_nome" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="total_funcionarios" fill="#4338ca"/>

                </BarChart>

            </ResponsiveContainer>

        </div>
    )
}