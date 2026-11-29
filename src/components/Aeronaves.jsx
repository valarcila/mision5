import { useState } from "react";
import Ficha from "./Ficha";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

export default function Aeronaves() {
  const aeronaves = Object.keys(AERONAVES);
  const [seleccionada, setSeleccionada] = useState("BXL");

  return (
    <section id="aeronaves" className="bg-fondo text-texto">
      <div className="mx-auto max-w-mediano2 px-pequeno py-grande wide:max-w-grande2">
        <Seccion
          etiqueta="02 / Aeronaves"
          titulo="Seis formas de volar"
          subtitulo="Selecciona un modelo para consultar su ficha técnica"
        />
        <div className="mt-mediano grid grid-cols-2 gap-pequeno sm:grid-cols-3 md:grid-cols-6">
          {aeronaves.map((aeronave) => (
            <button
              type="button"
              key={aeronave}
              onClick={() => setSeleccionada(aeronave)}
              aria-pressed={seleccionada === aeronave}
              className={`cursor-pointer rounded-radio border px-pequeno py-pequeno hover:bg-texto hover:text-fondo focus-visible:ring-2 motion-safe:transicion-suave ${seleccionada === aeronave ? "bg-texto text-fondo" : ""}`}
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
