import React from "react";
import style from "./ProductDetails.module.css";
import Image from "next/image";
import { aBeezee } from "@/font";
import { CardsData } from "@/constant/Card";
function ProductDetails(props: {cardId:number}) {
    let data = CardsData.find((item) =>{return item.id == props.cardId})
  return (

    <>
      <section className={style.productDetails}>
        <div
          className={style.productDetailsImage}
          style={{ backgroundColor: data?.backgroundColor }}
        >
          <Image
            src={data?.src || "/pic2.png"}
            alt="Product Image 1"
            width={400}
            height={600}
            className={style.cardImg}
          />
        </div>
        <div className={style.productDetailsText}>
          <h1 className={`${aBeezee.className}`}>
            {data?.heading}
          </h1>
          <p>${data?.price}</p>
          <div className={style.cartDiv}>
            <input type="number" name="" id="" />
            <button className={style.cartButton}>ADD TO CART</button>
          </div>

          <p style={{ fontSize: "30px" }}>Product Detail</p>
          <p style={{ fontSize: "16px" }}>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia ipsa
            cum asperiores odit, voluptas non modi voluptate. Non veniam,
            aperiam hic a officia quia esse vel libero, quae mollitia ullam!
            Quia ipsa
            cum asperiores odit, voluptas non modi voluptate. Non veniam,
            aperiam hic a officia quia esse vel libero, quae mollitia ullam!
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia ipsa
            cum asperiores odit, voluptas non modi voluptate. Non veniam,
            aperiam hic a officia quia esse vel libero, quae mollitia ullam!
            Quia ipsa
            cum asperiores odit, voluptas non modi voluptate. Non veniam,
            aperiam hic a officia quia esse vel libero, quae mollitia ullam!
          </p>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
