import Link from "next/link"

export default function Home() {

    return (

        <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

            <section className="max-w-5xl w-full">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <div>

                        <span className="text-zinc-500 uppercase tracking-[0.3em] text-sm">
                            Sistema Corporativo
                        </span>

                        <h1 className="text-6xl font-bold leading-tight mt-6">
                            Momento Dashboard
                        </h1>

                        <p className="text-zinc-400 text-lg mt-6 leading-relaxed">
                            Plataforma administrativa da Momento para gerenciamento
                            de funcionários, departamentos, vendas e operações.
                        </p>

                        <div className="flex gap-4 mt-10">

                            <Link
                                href="/dashboard"
                                className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-zinc-200 transition"
                            >
                                Entrar no Dashboard
                            </Link>

                            <Link
                                href="/funcionarios"
                                className="border border-zinc-800 px-6 py-3 rounded-xl hover:bg-zinc-900 transition"
                            >
                                Ver Funcionários
                            </Link>

                        </div>

                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

                        <div className="grid grid-cols-2 gap-6">

                            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
                                <p className="text-zinc-500 text-sm">
                                    Funcionários
                                </p>

                                <h2 className="text-4xl font-bold mt-3">
                                    42
                                </h2>
                            </div>

                            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
                                <p className="text-zinc-500 text-sm">
                                    Departamentos
                                </p>

                                <h2 className="text-4xl font-bold mt-3">
                                    6
                                </h2>
                            </div>

                            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
                                <p className="text-zinc-500 text-sm">
                                    Vendas
                                </p>

                                <h2 className="text-4xl font-bold mt-3">
                                    120
                                </h2>
                            </div>

                            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
                                <p className="text-zinc-500 text-sm">
                                    Produtos
                                </p>

                                <h2 className="text-4xl font-bold mt-3">
                                    18
                                </h2>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </main>

    )
}