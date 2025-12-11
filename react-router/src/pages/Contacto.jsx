import React from 'react';

const Contacto = () => {
  
  // Función de ejemplo para manejar el envío del formulario.
  // En React, el manejo de datos (inputs controlados) se haría aquí.
  const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log("Formulario enviado.");
    // Aquí iría la lógica para enviar los datos a un API, por ejemplo.
  };

  return (
    <section>
      <div className="contenedorr">
        
        {/* Título principal */}
        <h1 className="jockey-one-regularr">Dejanos tus datos</h1> 
        
        <div className="el_del_formm">
          <form className="formm" onSubmit={handleSubmit}>
            
            {/* Campo: Nombre */}
            <h2 className="nombree">Nombre:</h2>
            <label htmlFor="inputName"></label>
            <input type="text" id="inputName" name="name" />
            
            {/* Campo: Email */}
            <h3 className="emaill">Email:</h3>
            <label htmlFor="inputEmail"></label>
            <input type="email" id="inputEmail" name="email" />
            
            {/* Campo: Número de teléfono */}
            <h4 className="telefono">Numero de telefono:</h4>
            <label htmlFor="inputNumber"></label>
            {/* Cambié el type a 'tel' para números de teléfono, aunque el original era 'number' */}
            <input type="tel" id="inputNumber" name="phone" /> 
            
            {/* Campo: Opinión/Mensaje */}
            <h4 className="opinion">Dejanos tu opinion:</h4>
            <label htmlFor="inputText"></label>
            {/* Recomendación: Usar textarea para opiniones largas */}
            <input type="text" id="inputText" name="opinion" />
            
            <div className="ambos">
              
              {/* Campo: Cita */}
              <h4 className="cita">Coordina tu cita:</h4>
              <label htmlFor="inputDate"></label>
              <input type="date" id="inputDate" name="date" />

              {/* Campo: Checkbox */}
              <label htmlFor="inputCheckbox"></label>
              <input type="checkbox" id="inputCheckbox" name="acceptTerms" />
            </div>

            {/* Botón de envío */}
            <button type="submit" className="boton">
              {/* Se recomienda usar solo texto o un span en lugar de <P> dentro de <button> */}
              <span className="PPPPPP">ENVIAR</span>
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacto;