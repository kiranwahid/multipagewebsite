import React from 'react'
import style from './Footer.module.css'
import { implexserif, inter } from '@/font'
import { FaSquareFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

import { RiInstagramFill } from "react-icons/ri";
function FooterSection() {
  return (
    <>
    <section className= {`${style.footer} ${inter.className} `}>
        <div className= {style.fashion}>
            <h1>Fashion.</h1>
            <p className= {implexserif.className}>SOCIAL MEDIA</p>
            <div className= {style.icon}>
                <FaSquareFacebook size={40} color= "blue"/>
                <FaXTwitter size={40} color= "black"/>
                <RiInstagramFill size={40} color='#E1306C'/>


            </div>
        </div>
        <div className= {style.shopDiv}>
<h1>SHOP</h1>
<ul>
    <li>Product</li>
    <li>Overview</li>
    <li>Pricing</li>
    <li>Release</li>
    
</ul>
        </div>
        <div className= {style.companyDiv}>
<h1>COMPANY</h1>
<ul>
    <li>About Us</li>
    <li>Contact</li>
    <li>News</li>
    <li>Support</li>
    
</ul>
        </div>
        <div className= {style.submitDiv}>
            <h1>STAY UP TO DATE</h1>
            <div className= {style.inputDiv}>
                <input type="text" placeholder= "Enter your email" className= {style.input}/>
                <button>Submit</button>
            </div>
        </div>
    </section>
    </>
  )
}

export default FooterSection