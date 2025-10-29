import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Mensagem from './mensagem.jsx'
import Salario from './salarioAumento.jsx'
import Media from './media.jsx'
import Area from './area.jsx'
import Soma from './soma.jsx'
import Subtracao from './subtracao.jsx'
import Multiplicacao from './multiplicacao.jsx'


function App() {
  const [contador, setContador, nome] = useState(0)

  return (
    <>
      {/* 1 */}
      <Mensagem nome="Bruna"/>

      {/* 2 */}
      <h1>Contador: {contador}</h1>
      <div>
        <button className='aumentar' onClick={() => setContador (contador +1)}>Aumentar</button>
        <button className='diminuir' onClick={() => setContador (contador -1)}>Diminuir</button>
        <button className='zerar' onClick={() => setContador (contador == 0)}>Zerar</button>
      </div>

      {/* 3 */}
      <h1>Aumento</h1>
      <Salario salario={1000} aumento={500}/>

      {/* 4 */}
      <h1>Media</h1>
      <Media nota1={5} nota2={5}/>

      {/* 5 */}
      <h1>Área do Retângulo</h1>
      <Area base={5} altura={10}/>

      {/* 6 */}
      <h1>Soma</h1>
      <Soma num1={10} num2={10}/>

      {/* 7 */}
      <h1>Subtração</h1>
      <Subtracao nume1={20} nume2={10}/>

      {/* 8 */}
      <h1>Multiplicação</h1>
      <Multiplicacao numero1={5} numero2={5}/>

    </>
  )
}

export default App
