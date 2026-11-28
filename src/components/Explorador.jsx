import { useState } from "react";
import Ficha from "./Ficha";
import { AERONAVES } from "../data/aeronaves";

export default function Explorador() {
  const aeronaves = Object.keys(AERONAVES);
  const [seleccionada, setSeleccionada] = useState("BXL");

  return (
    <section id="aeronaves" className="bg-fondo text-texto">
      <div className="mx-auto max-w-6xl px-pequeno py-grande wide:max-w-7xl">
        <p className="etiqueta-seccion">02 / Explorador</p>
        <h2 className="mt-pequeno text-subtitulo font-bold">
          Seis formas de volar
        </h2>
        <p className="mt-pequeno text-cuerpo">
          Selecciona un modelo para consultar su ficha técnica
        </p>
        <div className="mt-mediano grid grid-cols-2 gap-pequeno sm:grid-cols-3 md:grid-cols-6">
          {aeronaves.map((aeronave) => (
            <button
              key={aeronave}
              onClick={() => setSeleccionada(aeronave)}
              className={`cursor-pointer rounded-radio border px-pequeno py-pequeno hover:bg-texto hover:text-fondo focus-visible:ring-2 ${seleccionada === aeronave ? "bg-texto text-fondo" : ""}`}
            >
              {aeronave}
            </button>
          ))}
        </div>
        <Ficha aeronave={AERONAVES[seleccionada]} />
      </div>
    </section>
  );
}
