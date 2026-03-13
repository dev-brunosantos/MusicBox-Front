"use client";

import { CardAgenda } from "../components/Cards/CardAgenda";
import { MenuMobile } from "../components/Menu/menuMobile";
import { RodapeMobile } from "../components/Rodape/rodapeMobile";

import { Calendar, Carousel, Card } from "antd";
import ptBR from "antd/locale";

export default function App() {


  return (
    <div>

      {/* Tela Home */}
      <section className="w-full h-screen py-15 px-5 flex flex-col items-center  border-b border-gray-300 relative bg-gray-100">
        <MenuMobile />

        <div className="w-full p-4 overflow-hidden">

          <h2 className="text-[30px] font-bold">Agenda</h2>

          <div className="w-full">

            <Carousel arrows infinite className="w-full p-2 border border-red-500">
              <CardAgenda />
              <CardAgenda />
              <CardAgenda />
            </Carousel>

          </div>

        </div>

        <div className="w-full p-4 overflow-hidden">

          <h2 className="text-[30px] font-bold">Agenda</h2>

          <div className="flex gap-4 overflow-auto">
            <CardAgenda />
            <CardAgenda />
            <CardAgenda />
          </div>

        </div>



        <RodapeMobile />
      </section>
    </div>
  );
}
