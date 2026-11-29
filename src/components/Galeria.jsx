import Figura from "./Figura";
import Seccion from "./Seccion";
import { AERONAVES } from "../data/aeronaves";

export default function Galeria() {
  const aeronaves = Object.keys(AERONAVES);

  return (
    <section id="galeria" className="bg-primario text-fondo">
      <div className="mx-auto max-w-6xl px-pequeno py-grande wide:max-w-7xl">
        <Seccion
          etiqueta="05 / Galería"
          titulo="Otra perspectiva del vuelo"
          subtitulo="Una mirada a la diversidad de la ingeniería aeronáutica"
        />
        <div className="mt-mediano grid grid-cols-1 gap-pequeno sm:grid-cols-2 md:grid-cols-3">
          {aeronaves.map((aeronave) => (
            <div
              key={aeronave}
              className={
                aeronave === "BXL"
                  ? "order-first md:col-span-2 md:row-span-2"
                  : ""
              }
            >
              <Figura aeronave={AERONAVES[aeronave]} galeria={true} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
