type Props = {
    headers:string[]
    data:any[]
}

export default function Table({ headers,data }:Props) {

    return (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">

            <table className="w-full border-collapse">

                <thead className="bg-zinc-900">

                    <tr>

                        {headers.map((header,index) => (

                            <th
                                key={index}
                                className="
                                    text-left
                                    p-4
                                    text-zinc-400
                                    font-medium
                                    border-b
                                    border-zinc-800
                                "
                            >
                                {header}
                            </th>

                        ))}

                    </tr>

                </thead>

                <tbody>

                    {data.map((item,index) => (

                        <tr
                            key={index}
                            className="
                                border-b
                                border-zinc-800
                                hover:bg-zinc-900/40
                                transition
                            "
                        >

                            {Object.values(item).map((value:any,i) => (

                                <td
                                    key={i}
                                    className="p-4 text-zinc-200"
                                >
                                    {value?.toString()}
                                </td>

                            ))}

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    )
}