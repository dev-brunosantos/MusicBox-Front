"use client"

import { useEffect, useState } from "react"
import { useAlunos } from "@/src/hooks/useAlunos";
import { IAluno, IAlunos } from "@/src/interfaces/IAlunos";
import { CardAluno } from "@/src/components/Cards/CardAluno";
import { Carousel, Form, Input, Modal } from "antd";
import { FaPlusCircle } from "react-icons/fa";
import Search from "antd/es/transfer/search";
import { CardFrequencia } from "@/src/components/Cards/CardFrequencia";
import { ModalAlunoDetalhe } from "@/src/components/Modal/ModalAlunoDetalhe";




export default function Alunos() {

    const {
        listaAlunos,
        buscaAlunoID,
    } = useAlunos();

    const [alunos, setAlunos] = useState<IAlunos[]>([]);

    const [alunoSelecionado, setAlunoSelecionado] = useState<IAluno>();

    const [abrirModal, setAbrirModal] = useState(false);
    const [abrirModalFrequencia, setAbrirModalFrequencia] = useState(false);

    const buscaAlunos = async () => {
        const data = await listaAlunos();

        if (!data) {
            return alert("Não foi encontrado nenhum aluno cadastrado no sistema.")
        }

        setAlunos(data)
    }

    const buscaAlunoPorID = async (id: string) => {
        const data = await buscaAlunoID(id);
        if (!data) {
            return alert("Não foi encontrado nenhum usuário vinculado ao ID informado.")
        }
        setAlunoSelecionado(data)
        setAbrirModal(true)
    }

    useEffect(() => {
        buscaAlunos()
    }, [])

    return (
        <section className="w-full h-screen px-5 flex flex-col items-center justify-evenly border-b border-gray-300">

            <div className="w-full flex flex-col gap-4">

                <div className="mb-4">
                    <h1 className="font-bold text-3xl">Lista de Alunos</h1>

                    <Search />
                </div>

                {alunos.map(a => (
                    <CardAluno
                        key={a.alunoID}
                        aluno={a}
                        alunoDetalhes={buscaAlunoPorID}
                    />
                ))}

            </div>

            <ModalAlunoDetalhe 
                open={abrirModal}
                onCancel={() => setAbrirModal(false)}
                aluno={alunoSelecionado!}
            />

            <Modal
                open={abrirModalFrequencia}
                onCancel={() => setAbrirModalFrequencia(false)}    
            >
                <Form>
                    <Input />
                </Form>
            </Modal>
        </section>
    )
}