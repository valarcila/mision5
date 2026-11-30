export default function Figura({ aeronave }) {
  return (
    <figure>
      <img
        src={aeronave.imagen}
        alt={aeronave.nombre}
        className="h-auto w-full rounded-radio shadow-fuerte group-hover:scale-[1.02] motion-safe:transition-transform"
      />
      <figcaption className="mt-muy-pequeno text-right text-auxiliar">
        <a
          href={aeronave.enlace}
          className="hover:underline focus-visible:ring-2"
        >
          &copy; Dmitri Popov, RAW Airplanes
        </a>
      </figcaption>
    </figure>
  );
}
