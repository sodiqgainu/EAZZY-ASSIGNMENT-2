'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

const AuthorInfo = ({name, job, city, img,}) => {

    const authRef = useRef()



  return (
    <div className='border-b-1 border-r-1 w-full h-full' >
        <div className=' w-full flex md:flex-row  flex-col md:gap-0 gap-4 items-center  p-5 py-7 ' ref={authRef}>
          
          <div className=' md:w-auto w-full flex  md:justify-baseline justify-center'>
               <div className='md:w-[60px] h-[80px] w-[80px]  md:h-[60px] rounded-full'>
                <img src={img} alt="" className=' object-cover object-center rounded-full w-full h-full  ' />
          </div>
           
          </div>
         
           

            <div className='flex flex-col gap-4  md:ml-8 ml-0 md:text-justify text-center '>
                <h2 className='text-xl genSemi'>{name}</h2>
                <div className='flex gap-7 items-center'>
                    <div className='flex items-center gap-2'>
                        <small className='genBold'>Job</small>
                        <small className='genLight'>{job}</small>
                    </div>

                    <div className='flex items-center gap-2'>
                        <small className='genBold'>City</small>
                        <small className='genLight'>{city}</small>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AuthorInfo