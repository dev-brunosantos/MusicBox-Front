import { ButtonHTMLAttributes } from "react";

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    titulo: string;
}

export const BtnComponent = ({ titulo, ...rest }: BtnProps) => {
    return(
        <button 
            className="w-full h-13 border rounded-md flex items-center justify-center font-bold text-[20px]"
            {...rest}
        >
            {titulo}
        </button>
    )
}