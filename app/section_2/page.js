"use client"
import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Section_2() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "bottom 70%",
          scrub: true,
        },
      })

      tl.from(headingRef.current, {
        y: 60,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          contentRef.current.children,
          {
            y: 50,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.18,
            ease: "power3.out",
          },
          "<-0.5",
        )
        .from(
          imageRef.current,
          {
            x: 160,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
          },
          "<-0.4",
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="w-full h-screen bg-white relative" ref={sectionRef}>
      <div className="absolute z-2 w-full h-screen font-crimson">
        <div className="flex ml-[10%] text-black">
          <div className="grid w-full">
            <h1
              ref={headingRef}
              className="text-6xl font-crimson font-bold text-gray-800 mt-40 tracking-wide leading-normal"
            >
              A Home You Can
              <br /> <span className="text-[#72CEEC]">Feel</span>
            </h1>
            <div ref={contentRef}>
              <div className="w-[40%] mt-[5%] h-[0.5] bg-black/20"></div>
              <p className="text-3xl mt-[5%]">
                Not just a house — a place where <br />
                light, air, and space work together.
              </p>
              <p className="text-3xl mt-[8%]">
                Every residence is designed to <br /> feel open, calm, and
                naturally <br /> connected to daily life.
              </p>
            </div>
          </div>
        </div>
        <img
          ref={imageRef}
          src="/home1.svg"
          alt="Home"
          className="absolute top-[15%] bottom-0 right-[10%] w-[40%] h-auto"
        />
      </div>
    </div>
  )
}
