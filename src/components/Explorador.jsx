import { useState } from "react"
import Ficha from "./Ficha"
import { AERONAVES } from "../data/aeronaves"

export default function Explorador() {
    const aeronaves = Object.keys(AERONAVES)
    const [seleccionada, setSeleccionada] = useState("BXL")

    return (
        <section id="aeronaves" className="bg-fondo text-texto">
            <div className="mx-auto max-w-6xl px-pequeno py-grande wide:max-w-7xl">
                <p className="etiqueta-seccion">02 / Explorador</p>
                <h2 className="text-subtitulo font-bold mt-pequeno">Seis formas de volar</h2>
                <p className="text-lg mt-pequeno">
                    Selecciona un modelo para consultar su ficha técnica
                </p>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-pequeno mt-mediano">
                    {aeronaves.map((aeronave) => (
                        <button
                            key={aeronave}
                            onClick={() => setSeleccionada(aeronave)}
                            className={`border rounded-radio px-pequeno py-pequeno cursor-pointer hover:bg-texto hover:text-fondo focus-visible:ring-2 ${seleccionada === aeronave ? "bg-texto text-fondo" : ""}`}
                        >
                            {aeronave}
                        </button>
                    ))}
                </div>
                <Ficha aeronave={AERONAVES[seleccionada]} />
            </div>
        </section>
    )
}
