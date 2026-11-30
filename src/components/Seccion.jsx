export default function Seccion({ etiqueta, titulo, subtitulo, uno = false }) {
  return (
    <div>
      <p className="flex items-center gap-pequeno etiqueta-seccion before:h-0.5 before:w-mediano before:bg-acento before:content-['']">
        {etiqueta}
      </p>
      {uno ? (
        <h1 className="mt-pequeno text-subtitulo font-bold tracking-tight sm:text-titulo lg:text-principal">
          {titulo}
        </h1>
      ) : (
        <h2 className="mt-pequeno text-subtitulo font-bold md:text-titulo">
          {titulo}
        </h2>
      )}
      <p className="mt-pequeno text-cuerpo">{subtitulo}</p>
    </div>
  );
}
