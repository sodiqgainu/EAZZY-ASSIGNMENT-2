'use client';
import gsap from 'gsap';
import React, { useEffect, useRef, useState } from 'react';
import Line from './Line';
import { FaBars, FaTimes } from 'react-icons/fa';
import MobileNav from './MobileNav';
import MotionLinks from './MotionLinks';
import { useGSAP } from '@gsap/react';

const Navbar = () => {

const [isActive, setIsActive] = useState(false)

const toggleMenu = () =>{
    setIsActive(!isActive);
}

useEffect(() =>{
gsap.to('.navCont',{opacity:1})

  gsap.fromTo('.navAnimate',{
    y:100,
  },{
    y:0,
    duration:1
  })
},[])

  return (
    <header className="z-[1000] bg-white/35  w-full backdrop-blur-lg fixed top-0 left-0 md:px-[3rem] px-[2rem] pt-[2rem]">
      <nav className="flex opacity-0 justify-between items-center overflow-hidden navCont">
        <MotionLinks className="genSemi text-[1.2rem] navAnimate">
          Fyrre Magazine
        </MotionLinks>

        <div className="hidden gap-5 items-center md:flex  navAnimate">
          <MotionLinks className="genReg text-[1rem]">Magazine</MotionLinks>

          <MotionLinks className="genReg text-[1rem]">Authors</MotionLinks>

          <MotionLinks className="genReg text-[1rem]">Podcast</MotionLinks>

          <h2 className='rotate-90'>|</h2>

          <MotionLinks>
            <img src="/images/insta.png" alt="" className='w-[90%]' />
          </MotionLinks>

           <MotionLinks>
            <img src="/images/twitter.png" alt="" className='w-[90%]' />
          </MotionLinks>

           <MotionLinks>
            <img src="/images/youtube.png" alt="" className='w-[90%]' />
          </MotionLinks>

           <MotionLinks>
            <img src="/images/wifi.png" alt="" className='w-[90%]' />
          </MotionLinks>
        </div>
        {/* hamburger toggle button */}

          <div onClick={toggleMenu} className='md:hidden block'>
            {
               isActive ? <FaTimes size={20} /> : <FaBars size={20} />
            }
          </div>

      </nav>
      {/* mobile nav */}
       <div className='fixed my-5 md:hidden block cursor-pointer   mx-auto inset-x-0 md:px-[3rem] px-[2rem]'>
          <MobileNav isActive={isActive} />
       </div>

      <Line />
    </header>
  );
};



export default Navbar;
