import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        const [rows]: any = await db.query(`

            SELECT 
                f.funcionario_id,
                f.primeiro_nome,
                f.sobrenome,
                f.email,
                f.salario,
                f.data_contratacao,

                d.departamento_nome,

                c.cargo_nome

            FROM funcionarios f

            LEFT JOIN departamentos d
            ON f.departamento_id = d.departamento_id

            LEFT JOIN cargos c
            ON f.cargo_id = c.cargo_id

            ORDER BY f.funcionario_id DESC

        `)

        return NextResponse.json(rows)

    } catch(error) {

        console.log(error)

        return NextResponse.json(
            { erro:"Erro ao buscar funcionários" },
            { status:500 }
        )
    }
}