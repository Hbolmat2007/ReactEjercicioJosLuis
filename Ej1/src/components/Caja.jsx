import "./Caja.css";

export function Caja({titulo, children}) {
    return (
        <section className="caja">
            <h2>{titulo}</h2>
            {children}
        </section>
    );
}