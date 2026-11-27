import { useState } from "react"

export default function Explorador() {
    const aeronaves = ["A320", "A350", "B747", "B777", "B787", "BXL"]
    const [seleccionada, setSeleccionada] = useState(aeronaves[5])

    return (
        <section id="aeronaves" className="bg-gris text-azul-muy-oscuro">
            <div className="mx-auto max-w-6xl px-4 py-seccion">
                <p className="text-sm uppercase tracking-wide">02 / EXPLORADOR</p>
                <h2 className="text-4xl font-bold mt-4">Seis formas de volar</h2>
                <p className="text-lg mt-4">
                    Selecciona un modelo para consultar su ficha técnica
                </p>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-8">
                    {aeronaves.map((aeronave) => (
                        <button
                            key={aeronave}
                            onClick={() => setSeleccionada(aeronave)}
                            className={`border rounded-sm px-4 py-4 cursor-pointer hover:bg-azul-muy-oscuro hover:text-gris focus-visible:ring-2 ${seleccionada === aeronave ? "bg-azul-muy-oscuro text-gris" : ""}`}
                        >
                            {aeronave}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}
