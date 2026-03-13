import { FaDollarSign, FaHome, FaList, FaPlusCircle, FaUserCircle } from "react-icons/fa"
import { BtnRodape } from "../Buttons/ButtonRodape"

export const RodapeMobile = () => {
    return (
        <footer className="w-full h-16 flex items-center justify-evenly border-t border-fray-100 shadow-md fixed bottom-0 left-0">
            <BtnRodape icone={FaHome}
                titulo="Início" link=""
            />

            <BtnRodape icone={FaList}
                titulo="Frequência" link=""
            />

            <button className="p-1 flex flex-col items-center justify-center border-2 rounded-full bg-white relative bottom-8">
                <FaPlusCircle size={70} />
            </button>

            <BtnRodape icone={FaDollarSign}
                titulo="Pag." link="/pagamentos"
            />

            <BtnRodape icone={FaUserCircle}
                titulo="Usuário" link=""
            />
        </footer>
    )
}