export default function Ficha({ aeronave }) {
    return (
        <div className="mt-mediano border rounded-radio p-mediano">
            <img
                src={aeronave.imagen}
                alt={aeronave.nombre}
                className="w-full rounded-radio"
            />
            <h3 className="text-subtitulo font-bold mt-pequeno">
                {aeronave.nombre}
            </h3>
        </div>
    )
}
