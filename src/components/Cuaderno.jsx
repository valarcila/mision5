import Figura from "./Figura";
import { AERONAVES } from "../data/aeronaves";

export default function Cuaderno() {
  const bxl = AERONAVES.BXL;

  return (
    <section className="bg-primario text-fondo">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-mediano px-pequeno py-grande md:grid-cols-10 wide:max-w-7xl">
        <div className="md:col-span-4">
          <p className="etiqueta-seccion">01 / Cuaderno de vuelo</p>
          <h1 className="mt-pequeno text-subtitulo font-bold sm:text-titulo lg:text-6xl">
            {bxl.nombre}
          </h1>
          <p className="mt-pequeno text-cuerpo leading-relaxed">
            La ingeniería detrás de una de las aeronaves más singulares del
            mundo.
          </p>
          <a
            href="#aeronaves"
            className="mt-mediano inline-block rounded-radio border px-mediano py-pequeno hover:bg-fondo hover:text-texto focus-visible:ring-2"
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
