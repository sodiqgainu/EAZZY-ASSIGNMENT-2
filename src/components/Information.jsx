'use client'
import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitTextAnimation from './SplitTextAnimation';
import Magnetic from './Magnetic';
gsap.registerPlugin(ScrollTrigger)

const Information = ({title, desc, img, infoArr, label}) => {

    const imgref = useRef()
    const imgCont = useRef()

useGSAP(() => {
  

gsap.fromTo(
    imgref.current,
    { 
       clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    },
    {
       clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    ease: 'power3.inOut',
    duration: 1.5,
    delay: 1,
    scrollTrigger: {
      trigger: imgCont.current,
      start: 'top bottom',
      end: 'bottom top',
    }
    }
  );

})
  

  return (
    <div className=' border-b-2  border-gray-400 justify-between flex lg:flex-row md:flex-col  flex-col gap-8 pb-[3rem] mb-[3rem]'>
        <div className='overflow-hidden lg:w-[25%] md:w-full relative   w-full' ref={imgCont}>
            <img src={img} alt="" data-speed='auto'   ref={imgref} className=' absolute w-full h-[160%]  object-cover' />
        </div>

        <div className='   w-full flex gap-9 flex-col justify-between'>
          <div>
                <SplitTextAnimation ease='power3.inOut' className='w-full genSemi text-[2rem]'>
                  {title}
                </SplitTextAnimation>
                <SplitTextAnimation ease='power3.inOut' className='w-full genReg text-[1rem] leading-relaxed '>
                  {desc}
                </SplitTextAnimation>
          </div>

        <div className=' flex sm:flex-row gap-[3rem] w-full  flex-col justify-between'>
          
                <div  className='flex gap-5 genReg sm:justify-start justify-between'>
                    <h2 data-speed='1.2'>{infoArr[0]}</h2>
                    <h2>{infoArr[1]}</h2>
                    <h2>{infoArr[2]}</h2>
                </div>  
        
            <Magnetic className='p-1 text-center sm:text-md md:text-md text-sm lg:w-auto w-32 rounded-full border'>
                {label}
            </Magnetic>
        </div>
        </div>
       
    </div>
  )
}

export default Information