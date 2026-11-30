import Figura from "./Figura";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

export default function Cuaderno() {
  const bxl = AERONAVES.BXL;

  return (
    <section className="bg-superficie fondo-plano text-sobre-superficie dark:border-y dark:border-sobre-superficie/15">
      <div className="mx-auto grid max-w-contenido grid-cols-1 items-center gap-mediano px-pequeno py-grande motion-safe:animate-start lg:grid-cols-12 wide:max-w-contenido-wide">
        <div className="lg:col-span-5">
          <Seccion
            etiqueta="01 / Cuaderno de vuelo"
            titulo={bxl.nombre}
            subtitulo="La ingeniería detrás de una de las aeronaves más singulares del mundo"
            uno={true}
          />
          <a
            href="#aeronaves"
            className="mt-mediano inline-block min-h-11 rounded-radio bg-acento px-mediano py-pequeno font-bold text-superficie hover:bg-sobre-superficie focus-visible:ring-2 motion-safe:transicion-suave"
          >
            Explorar aeronaves
          </a>
        </div>
        <div className="lg:col-span-7">
          <Figura aeronave={bxl} />
        </div>
      </div>
    </section>
  );
}
