import Contenedor from "./Contenedor";
import Figura from "./Figura";

export default function Ficha({ aeronave }) {
  return (
    <div className="mt-mediano grid grid-cols-1 items-center gap-mediano rounded-radio border p-pequeno motion-safe:animate-start md:p-mediano lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="etiqueta-seccion">{aeronave.categoria}</p>
        <h3 className="mt-muy-pequeno text-subsubtitulo font-bold">
          {aeronave.nombre}
        </h3>
        <p className="mt-pequeno text-cuerpo">{aeronave.descripcion}</p>
        <div className="mt-mediano grid grid-cols-2 gap-muy-pequeno">
          <Contenedor titulo="Longitud" subtitulo={`${aeronave.longitud} m`} />
          <Contenedor titulo="Motores" subtitulo={aeronave.motores} />
          <Contenedor titulo="Tipo" subtitulo={aeronave.tipo} />
          <Contenedor titulo="Uso" subtitulo={aeronave.uso} />
        </div>
      </div>
      <div className="lg:col-span-7">
        <Figura aeronave={aeronave} />
      </div>
    </div>
  );
}
