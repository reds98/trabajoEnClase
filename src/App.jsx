import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tarjeta from './Tarjeta.jsx'
import Anuncio from './Anuncio.jsx'
import Formulario from './Formulario.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ display: 'flex', gap: '30px', padding: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Tarjeta/>
        <Anuncio/>
        <Formulario/>
      </div>
    </>
  )
}

export default App
