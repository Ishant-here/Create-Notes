import React from 'react'

const Card = (props) => {
    
    console.log(props)

  return (
   <div className='card'>
        <img src= {props.img}
         alt="" />
        <h1>{props.user}</h1>
        <h3>{props.age}</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad, dolore?</p>
        <button>Submit</button>
      </div>
  )
}

export default Card
