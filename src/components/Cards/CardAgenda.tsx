import { Button, Card } from "antd"

export const CardAgenda = () => {
    return (
        <Card
            className="w-full shadow-lg"
            title="Bruno Santos"
            extra={<Button type="link">Detalhes</Button>}
        >
            <div>
                <p>
                    <span className="font-bold">Turma: </span>
                    Teclado 1
                </p>
                <p>
                    <span className="font-bold">Data: </span>
                    04/03/2026
                </p>
                <p>
                    <span className="font-bold">Horário: </span>
                    19:00 - 20:00
                </p>
            </div>
        </Card>
    )
}