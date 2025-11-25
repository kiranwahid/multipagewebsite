import React from 'react'
import style from './Heading.module.css'

function Heading() {
  return (
    <>
    <div className= {style.heading}>
        <h1>Our Product</h1>
        <div className= {style.underline}></div>
        <p>Here you can check our new product with fair price on Fashion</p>
    </div>
    
    </>
  )
}

export default Heading