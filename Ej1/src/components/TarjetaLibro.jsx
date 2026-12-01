import { useState } from 'react';
import './TarjetaLibro.css';

export function TarjetaLibro ({id, titulo, autor, paginas, onAnadir, disponible = true}) {
    return (
        <div className="tarjeta">
            <p>{titulo}, de {autor}. <br /><span className='paginas'> {paginas} páginas.</span><br /></p> 
            <p style={disponible ? {color: 'green'} : {color:'gray'}}>{disponible ? "Disponible" : "Prestado"}</p>
            {paginas < 200 && <p>¡Lectura corta!</p>}

            <button onClick={() => onAnadir(id)} disabled={!disponible}>
                Añadir a mi lista
            </button>
        </div>
    );
}