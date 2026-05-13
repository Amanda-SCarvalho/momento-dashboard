import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        const [rows] = await db.query(`
            SELECT *
            FROM departamentos
        `)

        return NextResponse.json(rows)

    } catch(error) {

        return NextResponse.json(
            { erro:"Erro ao buscar departamentos" },
            { status:500 }
        )
    }
}