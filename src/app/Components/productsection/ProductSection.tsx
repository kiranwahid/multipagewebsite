import React from 'react'
import style from './ProductSection.module.css'
import Image from 'next/image'
import { IoStar } from "react-icons/io5";
import { CardsData } from '@/constant/Card';
import Link from 'next/link';
function ProductSection() {
  return (
    <>
    <section className= {style.product}>
        
    {CardsData.map((item,index) =>{
      return(
<Link href={`/shop/${item.id}`}>
<div className={style.card} key={index}>
          <div className= {style.topImgDiv} style={{backgroundColor:item.backgroundColor}} >
            <Image src= {item.src} alt="Product Image 1" width={300} height={450} className= {style.cardImg} />
          </div>
          <div className= {style.bottomtextDiv}>
            <div className= {style.starDiv}>
              {[...Array(item.rating)].map((_, index) =>{
                return(
                  <IoStar color='orange' size={32} key={index}/>

                )
              })}

            </div>
            <p style={{fontSize:"1.25rem"}}>{item.heading}</p>
            <p style= {{fontWeight:600}}>{item.price}</p>
          </div>
        </div>


</Link>
      )
    })}
        

    </section>
    </>
  )
}

export default ProductSection