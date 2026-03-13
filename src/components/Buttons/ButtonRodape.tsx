import Link from "next/link";
import { IconType } from "react-icons";

interface BtnRodapeProps {
    icone: IconType;
    titulo: string;
    link: string;
}

export const BtnRodape = ({ icone: Icon, titulo, link }: BtnRodapeProps) => {
    return (
        <button className="w-22 p-1 flex flex-col items-center justify-center">
            <Icon size={35} />
            
            <Link href={link}>
                {titulo}
            </Link>
        </button>
    )
}