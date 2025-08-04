'use client'
import About from "@/components/About";
import Authors from "@/components/Authors";
import Description from "@/components/Description";
import Footer from "@/components/Footer";
import HeroImg from "@/components/HeroImg";
import HeroText from "@/components/HeroText";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Podcast from "@/components/Podcast";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/all";
import ScrollTrigger from "gsap/ScrollTrigger";

import { useEffect, useRef } from "react";
 gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

export default function Home() {


  const wrapper = useRef()
  const content = useRef()
useEffect(() => {
let smooth = ScrollSmoother.create({
  wrapper:wrapper.current,
  content:content.current,
  smooth: 1.5,
  smoothTouch: 0.1,
  normalizeScroll: true,
  ignoreMobileResize: true,
  effects:'true'
})

ScrollTrigger.refresh()

return () => {
  smooth.kill()
}

}, [])


  return (
 
    <div ref={wrapper}>
      <div ref={content} >
        <div  className=" md:px-[3rem] px-[2rem] py-[2rem] genBold">
        <Navbar/>
      <HeroText/>
      <Marquee/>
      <About/>
      <HeroImg/>
      <Description/>
      <Podcast/>
      <Authors/>
        </div>
           <Footer/>
      </div>
     
      
    </div>
   
  );
}
