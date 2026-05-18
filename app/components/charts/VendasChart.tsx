"use client"

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts"

export default function VendasChart({ data }: any) {

        const dadosOrdenados = [...data].sort(
        (a,b) => b.valor_total - a.valor_total
    )

    const topProdutos = dadosOrdenados.slice(0,10)

    return (

        <ResponsiveContainer width="100%" height={500}>

            <BarChart
                data={topProdutos}
                layout="vertical"
                margin={{
                    top: 10,
                    right: 30,
                    left: 80,
                    bottom: 10
                }}
            >

                <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#27272a"
                />

                <XAxis
                    type="number"
                    stroke="#a1a1aa"
                />

                <YAxis
                    type="category"
                    dataKey="produto"
                    stroke="#a1a1aa"
                    width={180}
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor:"#18181b",
                        border:"1px solid #27272a",
                        borderRadius:"12px",
                        color:"#fff"
                    }}
                />

                <Bar
                    dataKey="valor_total"
                    fill="#4338ca"
                    radius={[0,12,12,0]}
                />

            </BarChart>

        </ResponsiveContainer>

    )
}