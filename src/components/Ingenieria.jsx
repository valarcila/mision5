import Contenedor from "./Contenedor";

export default function Ingenieria() {
  return (
    <section id="ingenieria" className="bg-primario text-fondo">
      <div className="mx-auto max-w-6xl px-pequeno py-grande wide:max-w-7xl">
        <p className="etiqueta-seccion">03 / Ingeniería</p>
        <h2 className="mt-pequeno text-subtitulo font-bold">
          Diseñado para lo extraordinario
        </h2>
        <p className="mt-pequeno text-cuerpo">
          Las soluciones de ingeniería que hacen único al Airbus BelugaXL
        </p>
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
