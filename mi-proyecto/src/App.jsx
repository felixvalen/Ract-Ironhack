import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>

        <h1>Felix Gillermo</h1>


        <h2>Valencia Henry</h2>


        <h3>Mis aficiones:</h3>
        <ul>
          <li>Viajes en familia</li>
          <li>Comer</li>
          <li>Estudiar cosas Random :=) </li>
          <li>Correr de vez en cuando</li>
          <li>Comer de nuevo</li>
          <li>Deportes</li>
          <li>Leer. Aunque  lo hago poco ;(</li>
          <li>Ya dije comer?</li>
        </ul>

        <img
          src="/Luna.jpg"
          alt="Imagen de ejemplo"
          style={{ borderRadius: "20px", marginTop: "10px" }}
        />

        <p>
          Visita <a href="https://www.google.com" target="_blank" rel="">Google (Promo gratis. yujuuuu!!)</a>
        </p>
      </div>

    </>
  )
}

export default App
