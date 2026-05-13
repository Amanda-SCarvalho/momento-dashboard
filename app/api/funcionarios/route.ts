import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {

  try {

    const [rows] = await db.query(`
      SELECT 
        funcionario_id,
        primeiro_nome,
        sobrenome,
        salario
      FROM funcionarios
    `);

    return NextResponse.json(rows);

  } catch (error) {

    return NextResponse.json(
      { erro: "Erro ao buscar funcionários" },
      { status: 500 }
    );
  }
}