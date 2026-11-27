export default function Cuaderno() {
  return (
    <section className="bg-azul-muy-oscuro text-gris">
      <div className="gap-8 mx-auto grid max-w-6xl grid-cols-1 items-center px-4 py-seccion md:grid-cols-10">
        <div className="md:col-span-4">
            <p className="text-sm uppercase tracking-wide">01 / Cuaderno de vuelo</p>
            <h1 className="text-4xl lg:text-6xl font-bold mt-4">Airbus BelugaXL</h1>
            <p className="text-lg leading-relaxed mt-4">
                La ingeniería detrás de una de las aeronaves más singulares del mundo.
            </p>
            <a href="#aeronaves" className="inline-block border rounded-sm px-6 py-4 mt-8 hover:bg-gris hover:text-azul-muy-oscuro focus-visible:ring-2">
                Explorar aeronaves
            </a>
        </div>
        <figure className="md:col-span-6">
            <img
                src="/images/beluga.jpg"
                alt="Airbus BelugaXL"
                className="w-full"
            />
            <figcaption>
                <a 
                    href="https://rawairplanes.com/view.php?id=1&page=1"
                    className="hover:underline"
                >
                    &copy; Dmitri Popov, RAW Airplanes
                </a>
            </figcaption>
        </figure>
      </div>
    </section>
  );
}
