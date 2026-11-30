import { useState } from "react";
import Seccion from "./Seccion";
import { HISTORIA } from "../data/historia";

export default function Historia() {
  const [actual, setActual] = useState(0);
  const hito = HISTORIA[actual];

  return (
    <section id="historia" className="bg-fondo text-texto">
      <div className="mx-auto max-w-contenido px-pequeno py-grande wide:max-w-contenido-wide">
        <Seccion
          etiqueta="04 / Historia"
          titulo="Los hitos que cambiaron la forma de volar"
          subtitulo="Más de un siglo de innovación, experiencia y desafíos tecnológicos"
        />
        {/* 6 columnas, cabe a 360px sin desbordar */}
        <ol className="mt-grande grid grid-cols-6 border-b border-secundario">
          {HISTORIA.map((h, index) => (
            <li key={h.ano}>
              <button
                type="button"
                onClick={() => setActual(index)}
                aria-pressed={actual === index}
                className={`relative flex min-h-11 w-full cursor-pointer flex-col items-center pb-pequeno text-auxiliar focus-visible:ring-2 sm:text-cuerpo ${actual === index ? "font-bold text-texto" : "text-secundario"}`}
              >
                {h.ano}
                <span
                  className={`absolute bottom-0 left-1/2 size-4 -translate-x-1/2 translate-y-1/2 rounded-full motion-safe:transicion-suave ${actual === index ? "scale-125 bg-acento" : "bg-secundario"}`}
                />
              </button>
            </li>
          ))}
        </ol>
        <div
          key={actual}
          className="mt-grande grid grid-cols-1 items-center gap-mediano motion-safe:animate-start lg:grid-cols-12"
        >
          <h3 className="text-subsubtitulo font-bold lg:col-span-5">
            {hito.titulo}
          </h3>
          <p className="text-cuerpo lg:col-span-7">{hito.descripcion}</p>
        </div>
      </div>
    </section>
  );
}
