export default function Seccion({ etiqueta, titulo, subtitulo, uno = false }) {
  return (
    <div>
      <p className="etiqueta-seccion">{etiqueta}</p>
      {uno ? (
        <h1 className="mt-pequeno text-subtitulo font-bold sm:text-titulo lg:text-principal">
          {titulo}
        </h1>
      ) : (
        <h2 className="mt-pequeno text-subtitulo font-bold">{titulo}</h2>
      )}
      <p className="mt-pequeno text-cuerpo leading-relaxed">{subtitulo}</p>
    </div>
  );
}
