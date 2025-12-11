import React from "react";
import primera from "../assets/primeraImagen.png"

function Home() {
    return (
        <>
         <div className="probando">
            <h1 className="jockey-one-regular">¿Quienes somos?</h1>
            <h2 className="texto">Somos una pagina web que buscamos digitalizar todo el mercado animal con el fin de concientizar a la sociedad a un mayor cuidado, respeto y cariño hacia los animales</h2>
            </div>
            <div className="contenedor"> 
                <div className="la_img">
                    <img src={primera} alt="perros uno al lado del otro"/>
                </div>
            </div>
            
        
        
        </>
    )
}

export default Home