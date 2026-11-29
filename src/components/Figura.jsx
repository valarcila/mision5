export default function Figura({ aeronave, galeria = false }) {
  return (
    <figure>
      <img
        src={aeronave.imagen}
        alt={aeronave.nombre}
        className={`w-full rounded-radio ${galeria ? "aspect-video object-cover" : ""}`}
      />
      <figcaption className="mt-muy-pequeno text-right text-xs">
        <a href={aeronave.enlace} className="hover:underline">
          &copy; Dmitri Popov, RAW Airplanes
        </a>
      </figcaption>
    </figure>
  );
}
