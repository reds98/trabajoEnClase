/*
==============================================
TAREAS A COMPLETAR:
==============================================
1. Crea la función manejarCambioNombre que reciba el evento
   y actualice el estado nombre con evento.target.value
   

2. Crea la función manejarCambioEmail que reciba el evento
   y actualice el estado email con evento.target.value

3. Conecta el input de nombre con el evento onChange
   onChange={manejarCambioNombre}

4. Conecta el input de email con el evento onChange
   onChange={manejarCambioEmail}

5. Muestra los valores de los estados en la Vista Previa
   - Descomenta {nombre} y {email}

*/

import React from 'react';
import { useState } from 'react';
import './Formulario.css';

function Formulario() {
  
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="formulario-container">
      <h3>Formulario de Registro</h3>
      
      <form className="formulario">
        <div className="campo">
          <label htmlFor="nombre">Nombre:</label>
          <input 
            type="text" 
            id="nombre" 
            name="nombre" 
            placeholder="Escribe tu nombre"
          />
        </div>

        <div className="campo">
          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="Escribe tu email"
          />
        </div>
      </form>

      <div className="preview">
        <h4>Vista Previa:</h4>
        <p><strong>Nombre:</strong> {/* {nombre} */}</p>
        <p><strong>Email:</strong> {/* {email} */}</p>
      </div>
    </div>
  );
}

export default Formulario;