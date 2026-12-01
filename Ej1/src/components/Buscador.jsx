export function Buscador({onBuscar}) {
    return (
        <input type="text" onChange={(e) => onBuscar(e.target.value)}/>
    );
}