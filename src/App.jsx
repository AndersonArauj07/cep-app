import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Input } from './components/input'

function App() {
  const nome = 'Anderson'
  return (

    <>

      <h1>Conferir CEP - {nome}</h1>

      <Input
        label="CEP"
        name="cep"
        id="cep"
      />
      <br />
      <Input
        label="Logradouro"
        name="Logradouro"
        id="Logradouro"
      />

      {/* <label htmlFor="cep">CEP</label>
      <input type="text" name="cep" id="cep" /> <br />

      <label htmlFor="logradouro">Logradouro</label>
      <input type="text" name="logradouro" id="logradouro" /> */}
    </>
  )
}

export default App
