import { IAluno } from "@/src/interfaces/IAlunos";
import { Carousel, Modal } from "antd"
import { CardFrequencia } from "../Cards/CardFrequencia";

interface ModalAlunoDetalheProps {
    open: boolean;
    onCancel: () => void;
    aluno: IAluno;
}

export const ModalAlunoDetalhe = ({ open, onCancel, aluno }:ModalAlunoDetalheProps) => {
    return(
        <Modal
                open={open}
                onCancel={onCancel}
            >
                <div className="w-full h-auto rounded-2xl flex flex-col">
                    <h1>
                        {aluno?.nome}
                    </h1>

                    <div>

                        {aluno?.matriculas.map(turma => (
                            <div key={turma?.id} className="p-4">

                                <div>
                                    <h2 className="font-bold text-2xl">{turma?.turma.turma}</h2>

                                    <div>
                                        <p className="font-bold text-lg">
                                            Instrumento:
                                            <span className="font-normal">{turma?.turma.instrumento}</span>
                                        </p>
                                        <div>
                                            <p>{turma?.turma.dia}</p>
                                            <p>{turma?.turma.horario}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}

                        {aluno?.matriculas.map(frequencia => (
                            <div key={frequencia.id} className="p-4">
                                <div>
                                    
                                    <div className="w-full h-full flex items-center justify-between">
                                        <h2 className="font-bold text-2xl">Frequencias</h2>
                                    </div>

                                    <div className="w-full h-full my-4 overflow-hidden">
                                        <Carousel>
                                            {frequencia.Frequencias.map(f => (
                                                <CardFrequencia
                                                    key={`${f.dataAula}`}
                                                    dataCompleta={f.dataAula}
                                                    status={f.status}
                                                    observacao={f.observacao}
                                                />
                                            ))}
                                        </Carousel>
                                    </div>
                                </div>
                            </div>
                        ))}


                    </div>
                </div>
            </Modal>
    )
}