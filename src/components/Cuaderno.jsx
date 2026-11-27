import { AERONAVES } from "../data/aeronaves"

export default function Cuaderno() {
  return (
    <section className="bg-primario text-fondo">
      <div className="gap-mediano mx-auto grid max-w-6xl grid-cols-1 items-center px-pequeno py-grande md:grid-cols-10 wide:max-w-7xl">
        <div className="md:col-span-4">
            <p className="etiqueta-seccion">01 / Cuaderno de vuelo</p>
            <h1 className="text-titulo lg:text-6xl font-bold mt-pequeno">{AERONAVES.BXL.nombre}</h1>
            <p className="text-lg leading-relaxed mt-pequeno">
                La ingeniería detrás de una de las aeronaves más singulares del mundo.
            </p>
            <a href="#aeronaves" className="inline-block border rounded-radio px-6 py-pequeno mt-mediano hover:bg-fondo hover:text-texto focus-visible:ring-2">
                Explorar aeronaves
            </a>
        </div>
        <figure className="md:col-span-6">
            <img
                src={AERONAVES.BXL.imagen}
                alt={AERONAVES.BXL.nombre}
                className="w-full"
            />
            <figcaption className="mt-2 text-xs text-right">
                <a 
                    href="https://rawairplanes.com/view.php?id=1&page=1"
                    className="hover:underline"
                >
                    &copy; Dmitri Popov, RAW Airplanes
                </a>
            </figcaption>
        </figure>
      </div>
    </section>
  );
}
