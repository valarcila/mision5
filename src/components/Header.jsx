export default function Header() {
    function toggleTema() {
        document.documentElement.classList.toggle("dark")
    }

    return(
       <header className = "bg-gris text-azul-muy-oscuro dark:bg-azul-muy-oscuro dark:text-gris">
            <nav className = "flex items-center justify-between max-w-6xl mx-auto p-4">
                <a href = "#inicio" className = "text-4xl font-bold">
                    air<span className = "text-azul-claro dark:text-azul-muy-claro">web</span>
                </a>
                <ul className = "hidden md:flex gap-6 font-medium">
                    <li><a href = "#aeronaves" className = "hover:underline">Aeronaves</a></li>
                    <li><a href = "#ingenieria" className = "hover:underline">Ingeniería</a></li>
                    <li><a href = "#historia" className = "hover:underline">Historia</a></li>
                    <li><a href = "#galeria" className = "hover:underline">Galería</a></li>
                </ul>
                <button
                    type = "button"
                    onClick = {toggleTema}
                    className = "border rounded-sm px-4 py-2 cursor-pointer hover:bg-azul-claro hover:text-gris focus-visible:ring-2"
                >
                    Cambiar tema
                </button>
            </nav>
       </header> 
    )
}
