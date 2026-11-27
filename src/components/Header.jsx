export default function Header() {
  function toggleTema() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <header className="bg-gris text-azul-muy-oscuro">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <a href="#inicio" className="text-4xl font-bold">
          air<span className="text-azul-claro">web</span>
        </a>
        <ul className="hidden gap-6 font-medium md:flex">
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
          className="cursor-pointer rounded-sm border px-4 py-2 hover:bg-azul-claro hover:text-gris focus-visible:ring-2"
        >
          Cambiar tema
        </button>
      </nav>
    </header>
  );
}
