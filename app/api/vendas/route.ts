import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        const [rows]: any = await db.query(`

            SELECT

                v.venda_id,

                p.produto_nome AS produto,

                CONCAT(
                    f.primeiro_nome,
                    ' ',
                    f.sobrenome
                ) AS vendedor,

                v.quantidade_vendida,

                p.produto_price,

                (
                    v.quantidade_vendida *
                    p.produto_price
                ) AS valor_total,

                v.venda_data

            FROM vendas v

            INNER JOIN produtos p
            ON v.produto_id = p.produto_id

            INNER JOIN funcionarios f
            ON v.funcionario_id = f.funcionario_id

            ORDER BY v.venda_data DESC

        `)

        return NextResponse.json(rows)

    } catch(error) {

        console.log(error)

        return NextResponse.json(
            { erro:"Erro ao buscar vendas" },
            { status:500 }
        )
    }
}