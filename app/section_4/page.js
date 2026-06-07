"use client"

import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function Section_4() {
  const sectionRef = useRef(null)
  const img1Ref = useRef(null)
  const img2Ref = useRef(null)
  const img3Ref = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
    })

    tl.to(img1Ref.current, {
      y: -50,
      ease: "none",
    })
      .to(
        img2Ref.current,
        {
          x: -900,
          rotation: -30,
          ease: "none",
        },
        0,
      )
      .to(
        img3Ref.current,
        {
          x: 900,
          rotation: 30,
          ease: "none",
        },
        0,
      )

    return () => {
      tl.scrollTrigger && tl.scrollTrigger.kill()
      tl.kill()
    }
  }, [])

  return (
    <div className="w-full h-[125vh] bg-black text-white">
      <div className="font-crimson">
        <div className="grid justify-center items-center mt-[2%] w-full">
          <h1 className="text-9xl">Latifa House</h1>
          <h2 className="text-4xl justify-center flex">
            Modern Minimal Living
          </h2>
          <div
            className="mt-[8%] flex justify-center relative"
            ref={sectionRef}
          >
            <img
              ref={img1Ref}
              src="/img/img_2.jpg"
              alt="Latifa House"
              className="w-[50%] absolute z-30 rounded-xl"
            />
            <img
              ref={img2Ref}
              src="/img/img_9.jpg"
              alt="Latifa House"
              className="w-[60%] absolute z-20 rounded-xl "
            />
            <img
              ref={img3Ref}
              src="/img/img_3.jpg"
              alt="Latifa House"
              className="w-[60%] absolute z-10 rounded-xl"
            />
          </div>
        </div>
        <div className="relative">
          <div className="absolute w-full z-10 text-4xl pt-[35%] flex gap-10 justify-center">
            <button className="cursor-pointer hover:text-gray-400 hover:translate-y-[5px]">
              Instagram
            </button>
            <button className="cursor-pointer hover:text-gray-400 hover:translate-y-[5px]">
              Contact
            </button>
            <button className="cursor-pointer hover:text-gray-400 hover:translate-y-[5px]">
              Sales Office
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section_4
