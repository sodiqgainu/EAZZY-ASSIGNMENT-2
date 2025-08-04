'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

const HeroText = () => {

const letters = useRef([])

useGSAP(() => {
    gsap.to(letters.current,{
        y:0,
        duration:0.8,
        stagger:0.1,
        ease:"back.out"
    })
})


  return (
    <div className='mt-[5rem] mb-[3rem] genBold text-center   w-full overflow-hidden'>
        <h2 className='lg:text-[16.5vw] md:text-[15vw] text-[14vw]  '>
            {'ART & LIFE'.split('').map((letter, i) =>(
                <span key={i} ref={(el) => (letters.current[i] = el)} className='inline-block translate-y-[250px]'>
                    {letter === " " ? '\u00A0' : letter}
                </span>
            ))}
            </h2>
    </div>
  )
}

export default HeroText