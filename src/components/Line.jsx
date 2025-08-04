'use client'
import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
gsap.registerPlugin(ScrollTrigger)

const Line = ({className}) => {

const lineRef = useRef()

useGSAP(() =>{

gsap.to(lineRef.current,{
    width:'100%',
    duration:2,
    scrollTrigger:{
        trigger:lineRef.current,
        start:'top bottom',
        end:'bottom top',
    }
})


})

  return (
    <div className={`${className}`}>
        <div className='w-0 my-3 bg-black h-[1px]' ref={lineRef} />
    </div>
  )
}

export default Line