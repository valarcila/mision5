export default function Contenedor({ titulo, subtitulo, numero = false }) {
  return (
    <div className="rounded-radio border bg-primario p-pequeno text-fondo">
      {numero && <p className="text-titulo font-bold">{numero}</p>}
      <p className="etiqueta-seccion">{titulo}</p>
      <p className="text-cuerpo font-bold">{subtitulo}</p>
    </div>
  );
}
