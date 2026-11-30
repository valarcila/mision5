import { useState } from "react";
import Ficha from "./Ficha";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

export default function Aeronaves() {
  const aeronaves = Object.keys(AERONAVES);
  const [seleccionada, setSeleccionada] = useState("BXL");

  return (
    <section id="aeronaves" className="bg-fondo text-texto">
      <div className="mx-auto max-w-contenido px-pequeno py-grande wide:max-w-contenido-wide">
        <Seccion
          etiqueta="02 / Aeronaves"
          titulo="Seis formas de volar"
          subtitulo="Selecciona un modelo para consultar su ficha técnica"
        />
        <div className="mt-mediano grid grid-cols-2 gap-pequeno sm:grid-cols-3 lg:grid-cols-6">
          {aeronaves.map((aeronave) => (
            <button
              type="button"
              key={aeronave}
              onClick={() => setSeleccionada(aeronave)}
              aria-pressed={seleccionada === aeronave}
              className={`min-h-11 cursor-pointer rounded-radio border px-pequeno py-pequeno text-center hover:bg-texto hover:text-fondo focus-visible:ring-2 motion-safe:transicion-suave ${seleccionada === aeronave ? "border-acento bg-texto text-fondo" : ""}`}
            >
              {aeronave}
            </button>
          ))}
        </div>
        {/* key, remontar ficha y relanzar animacion al cambiar */}
        <Ficha key={seleccionada} aeronave={AERONAVES[seleccionada]} />
      </div>
    </section>
  );
}
