import './App.css';
import arrayLibros from './datos';
import { Catalogo } from './components/Catalogo';
import { Caja } from './components/Caja';
import { use, useState } from 'react';
import { Buscador } from './components/Buscador';

function App() {
    const [busqueda, setBusqueda] = useState("")
    const [lectura, setLectura] = useState([])

    
    function onAnadir(titulo) {
        let encontrado = arrayLibros.find((libro) => 
            libro.titulo === titulo && libro.disponible
        );

        if (encontrado!== undefined) {
            setLectura([...lectura, encontrado]); 
        }
    }

    let numLibros, librosFiltrados;
    let arrayFiltrado = []; 
    arrayLibros.forEach(function(libro) {
        if (libro.titulo.toLowerCase().includes(busqueda.toLowerCase())) {
            arrayFiltrado.push(libro);
        }
    })
    numLibros = arrayLibros.length
    librosFiltrados = arrayFiltrado.length;
    return (
        <div>
            <Caja titulo={"Catálogo"}>
                <center>
                    <Buscador onBuscar={setBusqueda}></Buscador> <br />
                </center>
                <p>Mostrando {librosFiltrados} libros de un total de {numLibros}</p>
                <Catalogo libros={arrayFiltrado} />
            </Caja>
        </div>
    );

}

export default App;