import Contenedor from "./Contenedor";
import Figura from "./Figura";

export default function Ficha({ aeronave }) {
  return (
    <div className="mt-mediano grid grid-cols-1 items-center gap-mediano rounded-radio border p-pequeno md:grid-cols-10 md:p-mediano">
      <div className="md:col-span-4">
        <p className="etiqueta-seccion">{aeronave.categoria}</p>
        <h3 className="mt-muy-pequeno text-subsubtitulo font-bold">
          {aeronave.nombre}
        </h3>
        <p className="mt-pequeno text-cuerpo leading-relaxed">
          {aeronave.descripcion}
        </p>
        <div className="mt-mediano grid grid-cols-2 gap-muy-pequeno">
          <Contenedor titulo="Longitud" subtitulo={`${aeronave.longitud} m`} />
          <Contenedor titulo="Motores" subtitulo={aeronave.motores} />
          <Contenedor titulo="Tipo" subtitulo={aeronave.tipo} />
          <Contenedor titulo="Uso" subtitulo={aeronave.uso} />
        </div>
      </div>
      <div className="md:col-span-6">
        <Figura aeronave={aeronave} />
      </div>
    </div>
  );
}
