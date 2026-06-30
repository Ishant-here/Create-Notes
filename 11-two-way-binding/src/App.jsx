import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')

  const formSubmitted = (elem) => {
    elem.preventDefault()
    console.log("form submitted")

    setTitle('')
  }

  return (
    <div>
      <form onSubmit={(elem) => {
        formSubmitted(elem)
      }}>
        <input type="text" 
        placeholder='Enter your name'
        value = {title}
        onChange={(elem) => {
          setTitle(elem.target.value)
        }}/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
