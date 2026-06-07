"use client"

import { useRef, useState, useEffect } from "react"
import { gsap } from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"
import Navbar from "./component/navbar/page"
import Section_2 from "./section_2/page"
import Section_3 from "./section_3/page"
import Section_4 from "./section_4/page"
export default function Home() {
  const darkRef = useRef(null)
  const lightRef = useRef(null)
  const heroRef = useRef(null)
  const [isLight, setIsLight] = useState(false)

  const toggleBackground = () => {
    if (!darkRef.current || !lightRef.current) return

    const toLight = !isLight
    gsap.to(lightRef.current, {
      opacity: toLight ? 1 : 0,
      duration: 1.2,
      ease: "power3.out",
    })
    gsap.to(darkRef.current, {
      opacity: toLight ? 0 : 1,
      duration: 1.2,
      ease: "power3.out",
    })
    setIsLight(toLight)
  }

  const handleMouseMove = (event) => {
    if (!darkRef.current || !lightRef.current) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 20

    gsap.to([darkRef.current, lightRef.current], {
      x,
      y,
      duration: 0.8,
      ease: "power2.out",
    })
  }

  const resetBackgroundPosition = () => {
    if (!darkRef.current || !lightRef.current) return

    gsap.to([darkRef.current, lightRef.current], {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    })
  }

  useEffect(() => {
    if (!heroRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const tween = gsap.to(heroRef.current, {
      opacity: 0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [])

  useEffect(() => {
    // initialize Lenis smooth scrolling and integrate with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    function raf(time) {
      lenis.raf(time)
      if (typeof ScrollTrigger !== "undefined" && ScrollTrigger.update) {
        ScrollTrigger.update()
      }
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <div
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetBackgroundPosition}
      >
        <div className="fixed top-0 left-0 w-full z-10">
          <div className="top-0 left-0 w-full z-20">
            <Navbar />
          </div>
        </div>

        <div className="w-full h-full fixed">
          <img
            ref={darkRef}
            src="/bg_dark.svg"
            alt="dark background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <img
            ref={lightRef}
            src="/bg_light.svg"
            alt="light background"
            className="absolute inset-0 w-full h-full object-cover opacity-0"
          />

          <main className="relative z-10 md:mt-[14%] mt-[20%] h-full font-crimson ">
            <div className="font-bold md:text-7xl text-3xl text-center md:tracking-widest tracking-wide leading-normal px-4 md:px-0">
              A HOME FOR QUIET
              <br /> MODERN LIVING.
            </div>
            <div className="flex md:flex-row flex-col justify-center items-center md:items-start md:mt-[10%] mt-[15%] md:gap-[30%] gap-10 px-4 md:px-0">
              <div className="md:mt-10 mt-6 md:text-3xl text-lg font-medium text-white md:w-[40%] w-full lg:text-left md:text-left">
                Minimal architecture, warm interiors, and
                <br /> spaces built to feel calm from the first step
                <br /> inside.
              </div>
              <div className="mt-6 md:mt-0">
                <button
                  onClick={toggleBackground}
                  className="px-6 py-3 bg-white/20 text-white font-bold md:text-lg text-base rounded-full cursor-pointer hover:bg-gray-200 hover:text-black transition duration-300"
                >
                  {isLight ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Section_2 />
      <Section_3 />

      <Section_4 />
    </>
  )
}
