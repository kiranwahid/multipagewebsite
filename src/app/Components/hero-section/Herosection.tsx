import React from 'react'
import style from './Herosection.module.css'
import Image from 'next/image'

import { instrumentSans, inter, italiana } from '@/font'


function Herosection() {
  return (
    <>
    <section className= {style.hero}>
<div className= {style.heroLeftDiv}>
    <h1 className= {italiana.className}>Discover And<br />  Find Your <br />  Own Style</h1>
    <p className= {instrumentSans.className}>
        Lorem ipsum dolor sit amet consectetur  Quia,<br />adipisicing elit.
        Quia, commodi perspiciatis quod <br />qui atque dicta.
    </p>
    <button>EXPLORE NOW</button>
</div>

<div className= {style.heroRightDiv}>
<div className= {style.heroRightDivImage}>
    <Image src= {"/men-removebg-preview.png"} alt= 'hero' width= {266} height= {599}/>
</div>
</div>
    </section>
    </>
  )
}

export default Herosection