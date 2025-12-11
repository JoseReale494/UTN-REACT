import React from "react";
import primeraa from "../assets/primeraCartaFINAL.jpg"
import segunda from "../assets/segundaCartaFINAL.jpg"
import tercera from "../assets/terceraCartaFINAL.jpg"
import cuarta from "../assets/cuartaCartaFINAL.jpg"



function Products() {
    return(
        
        <>
            <section>
            <h1 className="jockey-one-regular">Locales</h1> 
            <div className="general">
                
                <div className="carta_1">
                    <div className="el_de_img"><img src={primeraa} alt=""/></div>
                    <h1 className="titulo">Correas para tu mascota</h1>
                    <p className="pp">Desde $5000 en adelante</p>
                </div>
                <div className="carta_2">
                    <div className="el_de_img2"><img src={segunda} alt=""/></div>
                    <h1 className="titulo">Las mejores casas a medida</h1>
                    <p className="pp">Hechas a medida para la comodidad de tu mascota </p>
                </div>
                <div className="carta_3">
                    <div className="el_de_img"><img src={tercera} alt=""/></div>
                    <h1 className="titulo">El mejor balanceado para tu hijo perruno</h1>
                    <p className="pp">Llevate dos y paga uno</p>
                </div>
                <div className="carta_4">
                    <div className="el_de_img2"><img src={cuarta} alt=""/></div>
                    <h1 className="titulo">Localizadores</h1>
                    <p className="pp">Localizadores super comodos para no perder de vista
                    a tu mascota</p>
                </div>
            </div>
        </section>
        </>  
    )
}

export default Products