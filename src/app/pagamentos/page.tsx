import { CardPagamento } from "@/src/components/Cards/CardPagamento";
import { Card, DatePicker } from "antd";

import ptBR from "antd/locale";

export default function Pagamentos() {
    return (
        <section className="w-full h-screen py-20 px-5 flex flex-col items-center  border-b border-gray-300 relative bg-gray-100">

            <div className="w-full overflow-hidden">
                <h2 className="text-[30px] font-bold">Lista de Pagamentos</h2>

                <div>

                    <CardPagamento />

                </div>
            </div>
        </section>
    )
}