import React, { useRef } from 'react'
import FooterMarquee from './FooterMarquee'

import SplitText from 'gsap/SplitText'
import ScrollTrigger from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(SplitText, ScrollTrigger)

const Footer = () => {

const splitTextRef = useRef()

let split;

useGSAP(() => {
SplitText.create(splitTextRef.current,{
    type:'words, lines',
    linesClass:'line',
    autoSplit:true,
    mask:'lines',
    onSplit:(self) =>{
        split = gsap.from(self.lines,{
              duration:1,
               yPercent:100,
               opacity:0,
               stagger:0.1,
               ease:'expo.out',
               scrollTrigger:{
                trigger:splitTextRef.current,
                start:'top 90%'
               }
        })
        return split
    }
})

})


  return (
    <div className=" genBold bg-black py-3 text-white">
        <FooterMarquee/>
        <div className='md:px-[3rem] md:gap-0 gap-6 flex md:flex-row  flex-col justify-between px-[2rem] py-[1rem] mt-[2rem] mb-[5rem] '>

            <h2 ref={splitTextRef} className='lg:text-5xl md:text-4xl text-3xl  genSemi md:w-[40%] w-[100%] leading-[1.2]'>DESIGN NEWS TO YOUR INBOX</h2>

            <div className='my-5 flex items-center'>
                <input type="text" placeholder='Email' className=' placeholder:text-black/60 text-black/60 py-2 genSemi px-3 focus:outline-none bg-white mr-2' />
                <button className='bg-white text-[#222] px-2.5 py-2.5 genSemi text-sm'>SIGN UP</button>
            </div>

          
        </div>


       
    </div>
  )
}

export default Footer