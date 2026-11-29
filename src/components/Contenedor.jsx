export default function Contenedor({ titulo, subtitulo, numero = false }) {
  return (
    <div className="rounded-radio border bg-primario p-pequeno text-fondo shadow-suave">
      {numero && <p className="text-titulo">{numero}</p>}
      <p className="etiqueta-seccion font-bold normal-case">{titulo}</p>
      <p className="text-cuerpo">{subtitulo}</p>
    </div>
  );
}
