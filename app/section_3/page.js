"use client"
import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"

const textItems = [
  "Open Flow Layout",
  "Natural Light Living",
  "Minimal Material Palette",
  "Private Comfort Zones",
]

const leftImages = [
  { src: "img/img_1.jpg", className: "w-[15%]" },
  { src: "img/img_2.jpg", className: "w-[15%] absolute top-[80%] left-[10%]" },
  { src: "img/img_3.jpg", className: "w-[15%] absolute top-[60%] left-[5%]" },
  { src: "img/img_4.jpg", className: "w-[15%] absolute top-[150%] left-[20%]" },
  { src: "img/img_5.jpg", className: "w-[15%] absolute top-[200%] left-[30%]" },
]

const rightImages = [
  { src: "img/img_6.jpg", className: "w-[15%]" },
  { src: "img/img_7.jpg", className: "w-[15%] absolute top-[80%] left-[15%]" },
  { src: "img/img_8.jpg", className: "w-[15%] absolute top-[60%] left-[5%]" },
  { src: "img/img_9.jpg", className: "w-[15%] absolute top-[150%] left-[20%]" },
  {
    src: "img/img_10.jpg",
    className: "w-[15%] absolute top-[200%] left-[15%]",
  },
]

const textPositionClasses = ["md:mr-[40%]", "md:mr-[20%]", "", "md:ml-[20%]"]

function Section_3() {
  const leftRefs = useRef([])
  const rightRefs = useRef([])
  const textRefs = useRef([])
  const highlightRefs = useRef([])
  const defaultIndex = 0

  useEffect(() => {
    gsap.set([...leftRefs.current, ...rightRefs.current], {
      autoAlpha: 0,
      x: 0,
    })
    showSequentialPair(defaultIndex)
    setTextActive(defaultIndex, false)
  }, [])

  const hideAllImages = () => {
    gsap.to([...leftRefs.current, ...rightRefs.current], {
      duration: 0.35,
      autoAlpha: 0,
      x: 0,
      ease: "power2.out",
      overwrite: "auto",
    })
  }

  const setTextActive = (activeIndex, withAnimation = true) => {
    textRefs.current.forEach((textEl, i) => {
      const highlightEl = highlightRefs.current[i]
      const isActive = i === activeIndex

      if (textEl) {
        gsap.to(textEl, {
          color: isActive ? "#fff" : "#000",
          scale: isActive ? 1.05 : 1,
          duration: withAnimation ? 0.25 : 0,
          ease: "power2.out",
          overwrite: "auto",
        })
      }

      if (highlightEl) {
        gsap.to(highlightEl, {
          width: isActive ? "100%" : "0%",
          duration: withAnimation ? 0.32 : 0,
          ease: "power2.out",
          overwrite: "auto",
        })
      }
    })
  }

  const showSequentialPair = (index) => {
    const leftIndex = index % leftImages.length
    const rightIndex = index % rightImages.length

    const leftImage = leftRefs.current[leftIndex]
    const rightImage = rightRefs.current[rightIndex]
    if (!leftImage || !rightImage) return

    gsap.fromTo(
      leftImage,
      { autoAlpha: 0, x: -40 },
      {
        duration: 0.65,
        autoAlpha: 1,
        x: 0,
        ease: "power2.out",
        overwrite: "auto",
      },
    )

    gsap.fromTo(
      rightImage,
      { autoAlpha: 0, x: 40 },
      {
        duration: 0.65,
        autoAlpha: 1,
        x: 0,
        ease: "power2.out",
        delay: 0.08,
        overwrite: "auto",
      },
    )
  }

  const handleMouseEnter = (index) => {
    setTextActive(index)
    hideAllImages()
    showSequentialPair(index)
  }

  const handleMouseLeave = () => {
    setTextActive(defaultIndex)
    hideAllImages()
    showSequentialPair(defaultIndex)
  }

  return (
    <div className="w-full h-screen bg-white relative">
      <div className=" h-full w-full">
        <div className="w-full h-screen font-crimson overflow-hidden">
          <div className="relative">
            <div className="absolute w-full p-5">
              {" "}
              {/* left */}
              {leftImages.map((image, index) => (
                <img
                  key={image.src}
                  ref={(el) => (leftRefs.current[index] = el)}
                  src={image.src}
                  className={`${image.className} opacity-0`}
                />
              ))}
            </div>

            <div className="absolute z-40 w-full p-5 left-[60%]">
              {" "}
              {/* right */}
              {rightImages.map((image, index) => (
                <img
                  key={image.src}
                  ref={(el) => (rightRefs.current[index] = el)}
                  src={image.src}
                  className={`${image.className} opacity-0`}
                />
              ))}
            </div>
          </div>

          <div className="relative z-50">
            {textItems.map((text, index) => (
              <div
                key={text}
                className={`flex justify-center mt-6 md:mt-[5%] text-black text-2xl md:text-5xl ${textPositionClasses[index]}`}
              >
                <h2
                  ref={(el) => (textRefs.current[index] = el)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  className="cursor-pointer transition-colors duration-200"
                >
                  <span className="relative inline-flex overflow-hidden">
                    <span
                      ref={(el) => (highlightRefs.current[index] = el)}
                      className="pointer-events-none absolute inset-0 w-0 bg-black"
                    />
                    <span className="relative z-10 inline-flex items-center">
                      <span className="mr-2 md:mr-6 text-lg md:text-4xl opacity-60">
                        0{index + 1}
                      </span>
                      {text}
                    </span>
                  </span>
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section_3
