"use client";

import Image from "next/image";

import logo from "../../../public/logomarca.png";

import { TiThMenu } from "react-icons/ti";
import { RiCloseLargeFill } from "react-icons/ri";
import { useState } from "react";


export const MenuMobile = () => {

    const [menuBar, setMenuBar] = useState(false);

    const abrirMenu = () => {
        setMenuBar(!menuBar)
    }

    return (
        <header
            className="w-full h-18 border-b border-gray-300 shadow-md fixed top-0 left-0 flex items-center justify-between z-50 bg-white"
        >
            <div>
                <Image
                    src={logo}
                    alt="Logo da MusicBox"
                    width={70} height={70}
                />
            </div>
            <nav className="relative w-full h-full">
                <button
                    className="h-full p-2 flex items-center justify-center absolute right-0"
                    onClick={abrirMenu}
                >
                    <TiThMenu size={35} />

                </button>

                <ul
                    className="h-[60vh] border border-gray-300 rounded-b-md shadow-md absolute right-0 top-full p-4 flex flex-col justify-evenly gap-4 overflow-hidden transition-all  bg-white"
                    style={{
                        width: menuBar ? "60%" : "0",
                        padding: menuBar ? "16px" : "0"
                    }}
                >
                    <a href="/" className="font-semibold text-[18px]">Home</a>
                    <a href="/alunos" className="font-semibold text-[18px]">Alunos</a>
                    <a href="" className="font-semibold text-[18px]">Turmas</a>
                    <a href="/pagamentos" className="font-semibold text-[18px]">Pagamentos</a>
                    <a href="" className="font-semibold text-[18px]">Configurações</a>
                </ul>

            </nav>
        </header>
    )
}