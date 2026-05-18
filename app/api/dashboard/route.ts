import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

    try {

        // TOTAL FUNCIONARIOS
        const [funcionarios]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM funcionarios
        `)

        // TOTAL DEPARTAMENTOS
        const [departamentos]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM departamentos
        `)

        // TOTAL VENDAS
        const [vendas]: any = await db.query(`
            SELECT COUNT(*) AS total
            FROM vendas
        `)

        // FATURAMENTO
        const [faturamento]: any = await db.query(`
            SELECT 
                SUM(
                    vendas.quantidade_vendida * produtos.produto_price
                ) AS total
            FROM vendas
            INNER JOIN produtos
            ON vendas.produto_id = produtos.produto_id
        `)

        // ULTIMOS FUNCIONARIOS
        const [ultimosFuncionarios]: any = await db.query(`
            SELECT *
            FROM funcionarios
            ORDER BY data_contratacao DESC
            LIMIT 5
        `)

        // PERFORMANCE VENDAS
        const [performance]: any = await db.query(`
            SELECT *
            FROM vendas_funcionario_performance
            ORDER BY total_vendas DESC
            LIMIT 5
        `)

        // TOTAL ESCRITÓRIOS
        const [escritorios]: any = await db.query(`
    SELECT COUNT(*) AS total
    FROM escritorios
`)

        // TOTAL PRODUTOS
        const [produtos]: any = await db.query(`
    SELECT COUNT(*) AS total
    FROM produtos
`)

        // MÉDIA SALARIAL
        const [mediaSalarial]: any = await db.query(`
    SELECT AVG(salario) AS media
    FROM funcionarios
`)

        // MAIOR SALÁRIO
        const [maiorSalario]: any = await db.query(`
    SELECT MAX(salario) AS maior
    FROM funcionarios
`)

        return NextResponse.json({

            funcionarios: funcionarios[0].total,

            departamentos: departamentos[0].total,

            vendas: vendas[0].total,

            faturamento: faturamento[0].total,

            escritorios: escritorios[0].total,

            produtos: produtos[0].total,

            mediaSalarial: Number(
                mediaSalarial[0].media
            ).toFixed(2),

            maiorSalario: maiorSalario[0].maior,

            ultimosFuncionarios,

            performance

        })

    } catch (error) {

        console.log(error)

        return NextResponse.json(
            { erro: "Erro dashboard" },
            { status: 500 }
        )
    }
}