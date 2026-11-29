import Figura from "./Figura";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

export default function Cuaderno() {
  const bxl = AERONAVES.BXL;

  return (
    <section className="bg-primario text-fondo">
      <div className="mx-auto grid max-w-mediano2 grid-cols-1 items-center gap-mediano px-pequeno py-grande motion-safe:animate-start md:grid-cols-10 wide:max-w-grande2">
        <div className="md:col-span-4">
          <Seccion
            etiqueta="01 / Cuaderno de vuelo"
            titulo={bxl.nombre}
            subtitulo="La ingeniería detrás de una de las aeronaves más singulares del mundo"
            uno={true}
          />
          <a
            href="#aeronaves"
            className="mt-mediano inline-block rounded-radio border px-mediano py-pequeno hover:bg-fondo hover:text-texto focus-visible:ring-2 motion-safe:transicion-suave"
          >
            Explorar aeronaves
          </a>
        </div>
        <div className="md:col-span-6">
          <Figura aeronave={bxl} />
        </div>
      </div>
    </section>
  );
}
