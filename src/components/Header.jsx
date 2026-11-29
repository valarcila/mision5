import { useState } from "react";

export default function Header() {
  const [hamburguesa, setHamburguesa] = useState(false);

  function toggleTema() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <header className="sticky top-0 z-50 bg-fondo text-texto">
      <nav className="mx-auto flex max-w-mediano2 flex-wrap items-center justify-between p-pequeno wide:max-w-grande2">
        <a href="#inicio" className="text-subtitulo font-bold sm:text-titulo">
          air<span className="text-secundario">web</span>
        </a>
        <ul
          id="menu"
          className={`order-last w-full flex-col gap-pequeno pt-pequeno font-medium md:order-none md:flex md:w-auto md:flex-row md:gap-mediano md:pt-0 ${hamburguesa ? "flex" : "hidden"}`}
        >
          <li>
            <a
              href="#aeronaves"
              onClick={() => setHamburguesa(false)}
              className="hover:underline"
            >
              Aeronaves
            </a>
          </li>
          <li>
            <a
              href="#ingenieria"
              onClick={() => setHamburguesa(false)}
              className="hover:underline"
            >
              Ingeniería
            </a>
          </li>
          <li>
            <a
              href="#historia"
              onClick={() => setHamburguesa(false)}
              className="hover:underline"
            >
              Historia
            </a>
          </li>
          <li>
            <a
              href="#galeria"
              onClick={() => setHamburguesa(false)}
              className="hover:underline"
            >
              Galería
            </a>
          </li>
        </ul>
        <button
          type="button"
          onClick={toggleTema}
          className="cursor-pointer rounded-radio border px-pequeno py-muy-pequeno hover:bg-secundario hover:text-fondo focus-visible:ring-2"
        >
          Cambiar tema
        </button>
        <button
          type="button"
          onClick={() => setHamburguesa(!hamburguesa)}
          className="size-11 cursor-pointer text-subtitulo focus-visible:ring-2 md:hidden"
          aria-label="menu"
          aria-expanded={hamburguesa}
          aria-controls="menu"
        >
          {hamburguesa ? <span>&times;</span> : <span>&#9776;</span>}
        </button>
      </nav>
    </header>
  );
}
