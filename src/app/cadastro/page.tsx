import { BtnComponent } from "@/src/components/Buttons";
import { InputComponent } from "@/src/components/Input";
import { TelaContainer } from "@/src/components/Tela";
import Image from "next/image";

import logo from "../../../public/logomarca.png";

export default function Cadastro() {
    return (
        <section className="w-full h-screen px-5 flex flex-col items-center justify-evenly border-b border-gray-300">
            <TelaContainer>
                <Image
                    src={logo}
                    alt="Logo da MusicBox"
                    width={250} height={300}
                />
            </TelaContainer>

            <TelaContainer>
                <InputComponent
                    label="Nome"
                    placeholder="Digite seu nome"
                />
                <InputComponent
                    label="E-mail"
                    placeholder="Digite seu e-mail"
                />

                <InputComponent
                    label="Senha"
                    isPassword={true}
                    placeholder="Digite sua senha"
                />
            </TelaContainer>

            <TelaContainer>
                <BtnComponent
                    titulo="Cadastrar"
                />

                <a href="/login">Já possui conta? Faça login</a>
            </TelaContainer>
        </section>
    )
}