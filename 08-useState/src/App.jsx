import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num + 1)
  }

  function decreaseNum() {
    setNum(num - 1)
  }

  function decreaseNumBy5() {
    setNum(num - 5)
  }

  function increaseNumBy5() {
    setNum(num + 5)
  }

  return (
    <div className='box'>
      <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={increaseNumBy5}>Increase By 5</button>
      <button onClick={decreaseNumBy5}>Decrease By 5</button>
      </div>
    </div>
  )
}

export default App
