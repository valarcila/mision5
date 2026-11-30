import { useLayoutEffect, useState } from "react";

export default function Header() {
  const [hamburguesa, setHamburguesa] = useState(false);

  const [oscuro, setOscuro] = useState(() => {
    const tema = localStorage.getItem("tema");

    if (tema !== null) return tema === "oscuro";

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // useLayoutEffect, aplicar clase antes del primer pintado, sin parpadeo
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", oscuro);
  }, [oscuro]);

  function toggleTema() {
    setOscuro(!oscuro);
    localStorage.setItem("tema", !oscuro ? "oscuro" : "claro");
  }

  return (
    <header className="sticky top-0 z-50 bg-fondo text-texto shadow-suave">
      <nav className="mx-auto flex max-w-contenido flex-wrap items-center justify-between p-pequeno wide:max-w-contenido-wide">
        <a
          href="#inicio"
          className="text-subtitulo font-bold focus-visible:ring-2 sm:text-titulo"
        >
          air<span className="text-secundario">web</span>
        </a>
        <ul
          id="menu"
          className={`order-last w-full flex-col gap-pequeno pt-pequeno font-medium lg:order-none lg:flex lg:w-auto lg:flex-row lg:gap-mediano lg:pt-0 ${hamburguesa ? "flex" : "hidden"}`}
        >
          {[
            ["#aeronaves", "Aeronaves"],
            ["#ingenieria", "Ingeniería"],
            ["#historia", "Historia"],
            ["#galeria", "Galería"],
          ].map(([href, texto]) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setHamburguesa(false)}
                className="hover:underline focus-visible:ring-2"
              >
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-pequeno">
          <button
            type="button"
            onClick={toggleTema}
            aria-pressed={oscuro}
            className="min-h-11 cursor-pointer rounded-radio border px-pequeno hover:bg-secundario hover:text-fondo focus-visible:ring-2 motion-safe:transicion-suave"
          >
            Cambiar tema
          </button>
          <button
            type="button"
            onClick={() => setHamburguesa(!hamburguesa)}
            aria-label="menu"
            aria-expanded={hamburguesa}
            aria-controls="menu"
            className="size-11 cursor-pointer text-subtitulo focus-visible:ring-2 lg:hidden"
          >
            {hamburguesa ? <span>&times;</span> : <span>&#9776;</span>}
          </button>
        </div>
      </nav>
    </header>
  );
}
