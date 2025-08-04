import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'

const FooterMarquee = () => {
const mar1 = useRef()
const mar2 = useRef()

const xPercent = useRef(0)
const direction = useRef(1)

useEffect(() => {
const animate = () =>{
  gsap.set(mar1.current,{xPercent: xPercent.current})
  gsap.set(mar2.current,{xPercent: xPercent.current})

  xPercent.current += direction.current * 0.1

  if(xPercent.current <= -100){
    xPercent.current = 0
  }

  if(xPercent.current > 0){
    xPercent.current = -100
  }

  requestAnimationFrame(animate)
}

animate()

},[])



  return (
    <div className=' flex items-center w-full overflow-hidden '>
        <div  className='flex  shrink-0' ref={mar1}>
           <img src="images/newsticker.png" className='w-full object-cover'  alt="" />
        </div>

        <div className=' genReg  flex   shrink-0   py-2 ' ref={mar2}>
           <img src="images/newsticker.png" className='w-full object-cover'  alt="" />
        </div>
    </div>
  )
}

export default FooterMarquee