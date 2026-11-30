import Figura from "./Figura";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

// BXL primero, no order-first
const { BXL, ...resto } = AERONAVES;
const GALERIA = [BXL, ...Object.values(resto)];

export default function Galeria() {
  return (
    <section
      id="galeria"
      className="bg-superficie text-sobre-superficie dark:border-y dark:border-sobre-superficie/15"
    >
      <div className="mx-auto max-w-contenido px-pequeno py-grande wide:max-w-contenido-wide">
        <Seccion
          etiqueta="05 / Galería"
          titulo="Otra perspectiva del vuelo"
          subtitulo="Una mirada a la diversidad de la ingeniería aeronáutica"
        />
        <div className="mt-mediano grid grid-cols-1 gap-pequeno sm:grid-cols-2 md:grid-cols-3">
          {GALERIA.map((aeronave, i) => (
            <div
              key={aeronave.nombre}
              className={`emerge ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <Figura aeronave={aeronave} zoom />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
