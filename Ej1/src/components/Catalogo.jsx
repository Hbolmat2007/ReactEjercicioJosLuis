import { TarjetaLibro } from "./TarjetaLibro";
export function Catalogo ({libros, onAnadir}) {
    if (libros.length === 0) {
        return (<p>No hay libros que coincidan.</p>);
    }
    
    return (
        <div>
            {libros.map((libro) => (
                <TarjetaLibro id={libro.id} onAnadir={onAnadir} titulo={libro.titulo} autor={libro.autor} paginas={libro.paginas} disponible={libro.disponible} key={libro.id}/>
            ))}
        </div>
    );
}