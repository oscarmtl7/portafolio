import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Bienvenido a mi portafolio</h1>
      <div className="card">
        Mi nombre es Oscar Montiel y esta pequeña web es para mostrar un poco de mi trabajo.


      </div>

      
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
