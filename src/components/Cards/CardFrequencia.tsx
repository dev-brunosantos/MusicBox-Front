import { Card } from "antd"

interface CardFrequenciaProps {
    dataCompleta: Date;
    status: string;
    observacao?: string;
}

export const CardFrequencia = ({
    dataCompleta, status, observacao
}: CardFrequenciaProps) => {

    const data = dataCompleta.toLocaleString().split("T")[0]
    const [ano, mes, dia] = data.split("-")

    const dataFormatada = `${dia}/${mes}/${ano}`

    return (
        <Card
            title={dataFormatada}
            className="w-full! h-full!"
        >
            <p className="font-bold">Status: <span style={{ color: status.toLowerCase() === "presente" ? "green" : "red"}}>{status}</span></p>
            <p>{observacao}</p>
        </Card>
    )
}