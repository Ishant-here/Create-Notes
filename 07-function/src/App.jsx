import React from 'react'


  function inputChange(val) {
    console.log(val);
  }


const App = () => {
  return (
    <div onChange={function(elem) {
      inputChange(elem.target.value)
    }}>
        <input type="text" placeholder='Enter Name'/>
    </div>
  )
}

export default App
