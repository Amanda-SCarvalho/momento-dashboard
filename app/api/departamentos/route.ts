import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        const [rows]: any = await db.query(`

            SELECT 
                d.departamento_id,
                d.departamento_nome,

                e.escritorio_nome,

                COUNT(f.funcionario_id) AS total_funcionarios,

                ROUND(AVG(f.salario),2) AS media_salarial,

                ROUND(SUM(f.salario),2) AS folha_salarial

            FROM departamentos d

            LEFT JOIN funcionarios f
            ON d.departamento_id = f.departamento_id

            LEFT JOIN escritorios e
            ON d.escritorio_id = e.escritorio_id

            GROUP BY d.departamento_id

            ORDER BY total_funcionarios DESC

        `)

        return NextResponse.json(rows)

    } catch(error) {

        console.log(error)

        return NextResponse.json(
            { erro:"Erro ao buscar departamentos" },
            { status:500 }
        )
    }
}