"use client";
import React, { useEffect } from "react";
import style from "./BestSelling.module.css";
import { aBeezee, abhayaLibre, instrumentSans } from "@/font";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { CardsData } from "@/constant/Card";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
function BestSelling() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);

  useEffect(() => {
    if (emblaApi) {
      console.log(emblaApi.slideNodes()); // Access API
    }
  }, [emblaApi]);
  return (
    <>
      <section className={style.bestSelling}>
        <h1 className={abhayaLibre.className}>BEST COLLECTION</h1>
        <p className={instrumentSans.className}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <div className={`${style.cardSection} ${style.embla}`} ref={emblaRef}>
          <div className={style.embla__container}>
            {/* card start*/}
            {CardsData.map((data) => {
              return (
                <div className={style.embla__slide} key={data.id}>
                  <div
                    className={style.cardImg}
                    style={{ backgroundColor: data.backgroundColor }}
                  >
                    <Image
                      src={data.src}
                      alt=" men"
                      width={371}
                      height={600}
                      className={style.image}
                    />
                  </div>
                  <div className={style.cardText}>
                    <h1 className={aBeezee.className}>{data.heading}</h1>
                    <div className={style.rating}>
                      <pre>
                        {data.price} | {data.rating}.0{" "}
                        <FaStar
                          size={25}
                          style={{ color: "yellow" }}
                          className={style.star}
                        />
                      </pre>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* card  end*/}
          </div>
        </div>
        <Link href={"/shop"}>
          <button>See More</button>
        </Link>
      </section>
    </>
  );
}

export default BestSelling;
