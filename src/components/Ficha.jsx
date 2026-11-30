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
        {/* cota plano tecnico*/}
        <div className="mt-pequeno flex items-center gap-pequeno text-auxiliar text-secundario">
          <span className="h-px flex-1 bg-secundario" />
          <span>{aeronave.longitud} m</span>
          <span className="h-px flex-1 bg-secundario" />
        </div>
      </div>
    </div>
  );
}
