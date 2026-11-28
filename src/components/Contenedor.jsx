export default function Contenedor({ titulo, value }) {
  return (
    <div className="rounded-radio bg-primario p-pequeno text-fondo">
      <p className="etiqueta-seccion">{titulo}</p>
      <p className="text-cuerpo font-bold">{value}</p>
    </div>
  );
}
