import React from 'react'
import './Cart.css'

const Cart = (props) => {
    
  return (
    <>
    <div className='perants'>
        <img src= {props.img} alt="" />
        <h1>{props.user}</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem quo necessitatibus, sed quis odit enim soluta architecto qui tenetur illo.</p>
        <button>clicke me</button>
    </div>
    </>
  )
}

export default Cart