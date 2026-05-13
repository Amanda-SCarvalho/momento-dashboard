import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        const [rows] = await db.query(`
            SELECT
    v.venda_id,
    p.nome AS produto,
    CONCAT(f.primeiro_nome,' ',f.sobrenome) AS vendedor,
    v.quantidade,
    v.valor_unitario,
    v.data_venda
FROM vendas v
JOIN produtos p
ON v.produto_id = p.produto_id
JOIN funcionarios f
ON v.vendedor_id = f.funcionario_id
        `)

        return NextResponse.json(rows)

    } catch (error) {

        console.log(error)

        return NextResponse.json(
            { erro: "Erro ao buscar vendas" },
            { status: 500 }
        )
    }
}