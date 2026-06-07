"use client"

import React from "react"

function Navbar() {
  return (
    <div>
      <nav>
        <ul className="flex font-medium md:text-lg text-sm font-crimson md:p-20 p-6 text-white">
          <li className="cursor-pointer md:text-4xl text-xl">Latifa House</li>
          <li className="md:text-4xl text-xl md:ml-[80%] ml-auto cursor-pointer">
            Explore
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
