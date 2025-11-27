/*
==============================================
TAREAS A COMPLETAR:
==============================================
1. Importa useState desde React
   import { useState } from 'react';

2. Crea un estado para el precio del anuncio iniciando en 1000
   const [precio, setPrecio] = useState(1000);

3. Crea la función incrementarPrecio que sume 1000 al precio actual
   

4. Muestra el precio actual en lugar de $1000
   Usa: Precio: ${precio}

5. Usa el operador ternario para mostrar el tipo de anuncio:
   - Si precio > 7000: "Anuncio Premium"
   - Si no: "Anuncio Regular"

6. Aplica la clase CSS correcta según el tipo:
   className={precio > 7000 ? "tipo-anuncio premium" : "tipo-anuncio regular"}

7. Conecta el botón "Aumentar Precio" con la función incrementarPrecio
   onClick={incrementarPrecio}

BONUS: Agrega un botón para resetear el precio a 1000
*/

import React from 'react';
import './Anuncio.css';

function Anuncio() {
  
  return (
    <div className="anuncio">
      <h2>Mi Anuncio</h2>
      
      <p className="precio-anuncio">Precio: $1000</p>
      
      <p className="tipo-anuncio">Anuncio Regular</p>
      
      <button>Aumentar Precio</button>
    </div>
  );
}

export default Anuncio;