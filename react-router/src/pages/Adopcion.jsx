import React from "react";
import adopcion1 from "../assets/adopcion2FINAL.jpg"
import adopcion2 from "../assets/adopcion3FINAL.jpg"
import adopcion3 from "../assets/adopcion4FINAL.jpg"
import adopcion4 from "../assets/adopcion5FINAL.jpg"
import adopcion5 from "../assets/adopcion6FINAL.jpg"
import adopcion6 from "../assets/adopcion7FINAL.jpg"
import adopcion7 from "../assets/adopcion8FINAL.jpg"
import adopcion8 from "../assets/adopcion9FINAL.jpg"
import adopcion9 from "../assets/adopcion10FINAL.jpg"
import adopcion10 from "../assets/adopcion11FINAL.jpg"




function Adopcion()  {

    return (
        <>
         <section>

            <h1 className="jockey-one-regular">Hogares con los que contamos</h1>
            <h2 className="jockey-one-regular">Casa feliz</h2> 
          <div className="imagenes">
              <div className="primera"><img src= {adopcion1} alt=""/></div>
              <div className="primera"><img src={adopcion2} alt=""/></div>
              <div className="primera"><img src={adopcion3} alt=""/></div>
              <div className="primera"><img src={adopcion4} alt=""/></div>
              <div className="primera"><img src={adopcion5} alt=""/></div>
              <div className="primera"><img src={adopcion6} alt=""/></div>
              <div className="primera"><img src={adopcion7} alt=""/></div>
              <div className="primera"><img src={adopcion8} alt=""/></div>
              <div className="primera"><img src={adopcion9} alt=""/></div>
           </div>
        </section>

        <section>
            <h2 className="jockey-one-regular">Dulce hogar</h2> 
          <div className="imagenes">
              <div className="primera"><img src={adopcion10} alt=""/></div>
              <div className="primera"><img src={adopcion5} alt=""/></div>
              <div className="primera"><img src={adopcion8} alt=""/></div>
              <div className="primera"><img src={adopcion4} alt=""/></div>
              <div className="primera"><img src={adopcion2} alt=""/></div>
              <div className="primera"><img src={adopcion9} alt=""/></div>
              <div className="primera"><img src={adopcion1} alt=""/></div>
              <div className="primera"><img src={adopcion6} alt=""/></div>
              <div className="primera"><img src={adopcion8} alt=""/></div>
           </div>
        </section>
        
        
        </>
    )
}

export default Adopcion;