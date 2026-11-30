export default function Figura({ aeronave, zoom = false }) {
  return (
    <figure>
      <img
        src={aeronave.imagen}
        alt={aeronave.nombre}
        className={`h-auto w-full rounded-radio shadow-fuerte dark:shadow-none dark:ring-1 dark:ring-sobre-superficie/20 ${zoom ? "zoom-suave" : ""}`}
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
