import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Incounter from './incounter'
import Batsman from './Batsman'
import Bowler from './Boler'
function App() {
  

  function handleClick(){
    alert('I am clicked')
  }

const handleClick3 = () => {
  alert('I am clicked 2')
}

const handleAdd5 = (num)=> {
  const newNum = num + 5;
  alert(newNum,'new number ADD')
}

  return (
    <>

      <h1>Vite + React</h1>
      <Bowler></Bowler>
      <Counter></Counter>
      <Batsman></Batsman>
      <Incounter></Incounter>
      <button onClick={handleClick}>Click ME</button>
      <button onClick={handleClick3}>Click MEE</button>
      <button onClick={()=>alert('I am Clicked3')}>Click MEEE</button>
      <button onClick={()=> handleAdd5(10)}>ADD Number</button>
    </>
  )
}

export default App
