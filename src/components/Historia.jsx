import { useState } from "react";
import Seccion from "./Seccion";
import { HISTORIA } from "../data/historia";

export default function Historia() {
  const [actual, setActual] = useState(0);
  const hito = HISTORIA[actual];

  return (
    <section id="historia" className="bg-fondo text-texto">
      <div className="mx-auto max-w-mediano2 px-pequeno py-grande wide:max-w-grande2">
        <Seccion
          etiqueta="04 / Historia"
          titulo="Los hitos que cambiaron la forma de volar"
          subtitulo="Más de un siglo de innovación, experiencia y desafíos tecnológicos"
        />
        <div className="mt-grande flex justify-between border-b border-secundario dark:border-primario">
          {HISTORIA.map((hito, index) => (
            <button
              key={hito.ano}
              type="button"
              onClick={() => setActual(index)}
              aria-pressed={actual === index}
              className={`flex cursor-pointer flex-col items-center gap-muy-pequeno focus-visible:ring-2 ${actual === index ? "font-bold text-primario dark:text-texto" : "text-secundario dark:text-primario"}`}
            >
              {hito.ano}
              <span
                className={`-mb-muy-pequeno size-4 rounded-full ${actual === index ? "bg-primario dark:bg-texto" : "bg-secundario dark:bg-primario"}`}
              />
            </button>
          ))}
        </div>
        <div className="mt-grande grid grid-cols-1 items-center gap-mediano md:grid-cols-10">
          <h3 className="text-subsubtitulo font-bold md:col-span-4">
            {hito.titulo}
          </h3>
          <p className="text-cuerpo leading-relaxed md:col-span-6">
            {hito.descripcion}
          </p>
        </div>
      </div>
    </section>
  );
}
