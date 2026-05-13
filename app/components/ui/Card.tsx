type Props = {
    titulo:string
    valor:string | number
}

export default function Card({ titulo,valor }:Props) {

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <span className="text-zinc-400">
                {titulo}
            </span>

            <h2 className="text-4xl font-bold mt-3">
                {valor}
            </h2>

        </div>
    )
}