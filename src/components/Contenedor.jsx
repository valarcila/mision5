export default function Contenedor({
  titulo,
  subtitulo,
  numero = false,
  className = "",
}) {
  return (
    <div
      className={`rounded-radio border border-sobre-superficie/30 bg-superficie p-pequeno text-sobre-superficie shadow-suave ${className}`}
    >
      {numero && <p className="text-titulo text-acento">{numero}</p>}
      <p className="etiqueta-seccion font-bold normal-case">{titulo}</p>
      <p className="text-cuerpo">{subtitulo}</p>
    </div>
  );
}
