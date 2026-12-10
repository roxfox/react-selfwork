import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

/* Il progetto dovrà avere le seguenti features:
Un titolo <h1> con una classe
Un input collegato ad una label, entrambi dovranno avere una classe
Nel file index.css attribuire dello stile attraverso le classi assegnate 
(ad esempio colorare il titolo ed ingrandire le dimensioni dell’input) */

function App() {


  return (
    <>
      <h1 className="title">Primo esercizio di react</h1>
      <label className="input-label" htmlFor="nome">
        Inserisci il tuo nome:
      </label>

      <input
        className="text-input"
        type="text"
        id="nome"
        placeholder="Scrivi il tuo nome..."
      />  
    </>
  )
}

export default App
