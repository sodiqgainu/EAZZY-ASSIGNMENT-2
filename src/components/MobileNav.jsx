import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import Magnetic from "./Magnetic";

const MobileNav = ({isActive}) =>{

const MobileRef = useRef()
const tl = useRef(null)



useGSAP(() => {
   tl.current = gsap.timeline({paused:true})
const links = gsap.utils.toArray('.link')


    tl.current.to(MobileRef.current,{
        clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration:'1.5',
        ease:'power3.inOut'
    }
    )

    
   tl.current.to(links, {
    y: 0,
    duration: 1.7,
    stagger: {
        amount:0.18
    },
 ease: 'power3.inOut'
   }, '0')
},{MobileRef})

useEffect(() =>{
    if(isActive){
        tl.current.play()
    }else{
        tl.current.reverse()
    }
},[isActive])

    return(
        <>
        <nav className="clipNav" ref={MobileRef}>
            <div className="bg-black  p-2 text-white  ">
                <ul>
                    <div className="overflow-hidden  ">
                        <li className="link p-3  hover:bg-white hover:text-black cursor-pointer rounded-lg">Magazine</li>
                    </div>
                   
                   <div className="overflow-hidden">
                        <li className="link p-3 hover:bg-white hover:text-black cursor-pointer rounded-lg">Authors</li>
                   </div>

                   <div className="overflow-hidden">
                        <li className="link p-3 hover:bg-white hover:text-black cursor-pointer rounded-lg">Podcast</li>
                   </div> 
                </ul>

                <div className="bg-white mx-[1rem] my-[2rem] px-[2rem] py-[1rem] flex justify-between rounded-lg">
                    <Magnetic className=''>
                        <img src="/images/insta.png" className="inline-block " alt=""  />
                    </Magnetic>

                    <Magnetic className=''>
                        <img src="/images/twitter.png" className="inline-block " alt="" />
                    </Magnetic>

                    <Magnetic className=''>
                        <img src="/images/youtube.png" className="inline-block " alt="" />
                    </Magnetic>

                    <Magnetic className=''>
                        <img src="/images/wifi.png" className="inline-block " alt="" />
                    </Magnetic>
                </div>
            </div>
        </nav>
        </>
    )
}

export default MobileNav;