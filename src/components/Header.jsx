import { useEffect, useState } from "react";

export default function Header() {
  const [hamburguesa, setHamburguesa] = useState(false);

  const [oscuro, setOscuro] = useState(() => {
    const tema = localStorage.getItem("tema");

    if (tema !== null) return tema === "oscuro";

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", oscuro);
  }, [oscuro]);

  function toggleTema() {
    setOscuro(!oscuro);
    localStorage.setItem("tema", !oscuro ? "oscuro" : "claro");
  }

  return (
    <header className="sticky top-0 z-50 bg-fondo text-texto shadow-suave">
      <nav className="mx-auto flex max-w-mediano2 flex-wrap items-center justify-between p-pequeno wide:max-w-grande2">
        <a
          href="#inicio"
          className="text-subtitulo font-bold focus-visible:ring-2 sm:text-titulo"
        >
          air<span className="text-secundario dark:text-primario">web</span>
        </a>
        <ul
          id="menu"
          className={`order-last w-full flex-col gap-pequeno pt-pequeno font-medium md:order-none md:flex md:w-auto md:flex-row md:gap-mediano md:pt-0 ${hamburguesa ? "flex" : "hidden"}`}
        >
          <li>
            <a
              href="#aeronaves"
              onClick={() => setHamburguesa(false)}
              className="hover:underline focus-visible:ring-2"
            >
              Aeronaves
            </a>
          </li>
          <li>
            <a
              href="#ingenieria"
              onClick={() => setHamburguesa(false)}
              className="hover:underline focus-visible:ring-2"
            >
              Ingeniería
            </a>
          </li>
          <li>
            <a
              href="#historia"
              onClick={() => setHamburguesa(false)}
              className="hover:underline focus-visible:ring-2"
            >
              Historia
            </a>
          </li>
          <li>
            <a
              href="#galeria"
              onClick={() => setHamburguesa(false)}
              className="hover:underline focus-visible:ring-2"
            >
              Galería
            </a>
          </li>
        </ul>
        <button
          type="button"
          onClick={toggleTema}
          aria-pressed={oscuro}
          className="cursor-pointer rounded-radio border px-pequeno py-muy-pequeno hover:bg-secundario hover:text-fondo focus-visible:ring-2 motion-safe:transicion-suave dark:hover:bg-primario"
        >
          Cambiar tema
        </button>
        <button
          type="button"
          onClick={() => setHamburguesa(!hamburguesa)}
          aria-label="menu"
          aria-expanded={hamburguesa}
          aria-controls="menu"
          className="size-11 cursor-pointer text-subtitulo focus-visible:ring-2 md:hidden"
        >
          {hamburguesa ? <span>&times;</span> : <span>&#9776;</span>}
        </button>
      </nav>
    </header>
  );
}
