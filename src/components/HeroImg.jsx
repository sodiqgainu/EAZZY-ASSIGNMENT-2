'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)


const HeroImg = () => {

const heroImgRef = useRef()
const img = useRef()

useGSAP(() => {
  gsap.to(heroImgRef.current, {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    ease: 'power3.inOut',
    duration: 1.5,
    delay: 1,
    scrollTrigger: {
      trigger: heroImgRef.current,
      start: 'top bottom',
      end: 'bottom top',
    }
  });

  gsap.fromTo(
    img.current,
    { y: '-20vw' },
    {
      scrollTrigger: {
        trigger: heroImgRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true, // makes it follow the scroll
        // markers: true, // uncomment to debug
      },
        y: '20vw',
      ease: 'none',
      
    }
  );
});

  return (
    <div className='animImg md:mt-[10rem] mt-auto' ref={heroImgRef}>
      <div className='overflow-hidden '>
           <img src="/images/HeroImg.png" alt="" className='w-full' ref={img} />
      </div>
       
    </div>
  )
}

export default HeroImg