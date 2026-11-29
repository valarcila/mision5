import Contenedor from "./Contenedor";
import Seccion from "./Seccion";

export default function Ingenieria() {
  return (
    <section id="ingenieria" className="bg-primario text-fondo">
      <div className="mx-auto max-w-mediano2 px-pequeno py-grande wide:max-w-grande2">
        <Seccion
          etiqueta="03 / Ingeniería"
          titulo="Diseñado para lo extraordinario"
          subtitulo="Las soluciones de ingeniería que hacen único al Airbus BelugaXL"
        />
        <div className="mt-mediano grid grid-cols-1 gap-pequeno md:grid-cols-3">
          <Contenedor
            numero="01"
            titulo="Fuselaje ampliado"
            subtitulo="Su estructura permite transportar componentes aeronáuticos de grandes dimensiones"
          />
          <Contenedor
            numero="02"
            titulo="Cabina rebajada"
            subtitulo="Facilita el acceso frontal a la zona de carga"
          />
          <Contenedor
            numero="03"
            titulo="Capacidad de carga"
            subtitulo="Permite transportar simultáneamente dos alas del Airbus A350"
          />
        </div>
      </div>
    </section>
  );
}
