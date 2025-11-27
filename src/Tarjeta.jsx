/*
==============================================
TAREAS A COMPLETAR:
==============================================
1. Modifica el componente para recibir props (nombre, precio, imagen)
   
2. Reemplaza "Nombre del Producto" con la prop 'nombre'

3. Descomenta y completa la etiqueta <img> usando la prop 'imagen'
   - El src debe ser la prop imagen

4. Reemplaza "$0.00" con la prop 'precio'
   Puedes usar: ${precio}

5. En App.jsx, usa el componente con diferentes valores:
   <Tarjeta nombre="Laptop" precio={999.99} imagen="url..." />
*/

import React from 'react';
import './Tarjeta.css';

function Tarjeta() {
  
  return (
    <div className="tarjeta">
      <h2>Nombre del Producto</h2>
      
      {/* <img src={???}  /> */}
      
      <div className="tarjeta-info">
        <p className="precio">$0.00</p>
      </div>
    </div>
  );
}

export default Tarjeta;