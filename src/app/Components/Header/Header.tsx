'use client'
import React from 'react'
import style from './Header.module.css'
import Link from 'next/link'
import { CiMenuBurger } from "react-icons/ci";
import { motion , AnimatePresence} from "framer-motion"



function Header() {
  const [open, setOpen] = React.useState<boolean>(false);
  // Add a showmenu function here to toggle the menu display when the burger icon is clicked.
  const showmenu = () =>{
setOpen(!open)
  }
  return (
    <>
        <header className= {style.header}>
            <h1>Fashion.</h1>
            <AnimatePresence>
{open == true ? (

<motion.div className= {`${style.headerLinks} ${style.adjust} `} 
key={"headerLinks"}
initial = {{height: 0,  opacity:0}}
animate = {{height: "400px",  opacity:1}}
exit={{height: 0,  opacity:0}}
  transition = {{duration: 0.5}} >
<ul>
      <li><Link href="/" style={{color:"#365567", fontWeight:"600"}}>Home</Link></li>
      <li><Link href="/shop">Shop</Link></li>
      <li><Link href="/">Feature</Link></li>
      <li><Link href="/">Contact</Link></li>
  </ul>
  <button>LOGIN</button>
  
</motion.div>

):
<div className= {style.headerLinks}>
  <ul>
      <li><Link href="/" style={{color:"#365567", fontWeight:"600"}}>Home</Link></li>
      <li><Link href="/shop">Shop</Link></li>
      <li><Link href="/">Feature</Link></li>
      <li><Link href="/">Contact</Link></li>
  </ul>
  <button>LOGIN</button>
  
  </div>

  
  }
  </AnimatePresence>
<CiMenuBurger size={35} className= {style.burger} onClick={showmenu}/>
        </header>
    </>
  )
}

export default Header