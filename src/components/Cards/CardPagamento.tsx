import { Button, Card, DatePicker } from "antd"

export const CardPagamento = () => {
    return (
        <Card title="Bruno Santos" className="relative">
            <div className="flex items-center justify-between">
                <p className="">Pago</p>

                <DatePicker
                    aria-label="Bruno"
                    format="DD/MM/YYYY"
                    placeholder="Selecione a data de pagamento"
                />
            </div>
        </Card>
    )
}