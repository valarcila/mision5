export default function Header() {
  function toggleTema() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <header className="bg-fondo text-texto">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-pequeno wide:max-w-7xl">
        <a href="#inicio" className="text-subtitulo font-bold sm:text-titulo">
          air<span className="text-secundario">web</span>
        </a>
        <ul className="hidden gap-mediano font-medium md:flex">
          <li>
            <a href="#aeronaves" className="hover:underline">
              Aeronaves
            </a>
          </li>
          <li>
            <a href="#ingenieria" className="hover:underline">
              Ingeniería
            </a>
          </li>
          <li>
            <a href="#historia" className="hover:underline">
              Historia
            </a>
          </li>
          <li>
            <a href="#galeria" className="hover:underline">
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
      </nav>
    </header>
  );
}
