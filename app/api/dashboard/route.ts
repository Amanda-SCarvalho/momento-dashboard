import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {

    try {

        // TOTAL FUNCIONÁRIOS
        const [funcionarios]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM funcionarios
        `);

        // TOTAL PRODUTOS
        const [produtos]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM produtos
        `);

        // TOTAL VENDAS
        const [vendas]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM vendas
        `);

        // FATURAMENTO
        const [faturamento]: any = await db.query(`
            SELECT
                SUM(v.quantidade_vendida * p.produto_price) AS total
            FROM vendas v
            JOIN produtos p
            ON v.produto_id = p.produto_id
        `);

        return NextResponse.json({
            funcionarios: funcionarios[0].total,
            produtos: produtos[0].total,
            vendas: vendas[0].total,
            faturamento: Number(faturamento[0].total).toFixed(2)
        });

    } catch (error) {

        console.log(error);

        return NextResponse.json(
            { erro: "Erro ao carregar dashboard" },
            { status: 500 }
        );
    }
}