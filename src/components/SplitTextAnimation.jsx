'use client'
import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'
import SplitType from 'split-type'







const SplitTextAnimation = ({children, className, ease, delay}) => {
    const splitRef = useRef()
    const splitRefCont = useRef()


useEffect(() => {

    let split = new SplitType(splitRef.current,{types: 'lines'})

split.lines.forEach(el => {
    let newDiv = document.createElement('div')
    newDiv.className = 'splitDiv'
    el.parentNode.insertBefore(newDiv, el) 
    newDiv.appendChild(el)
    console.log(el)
});

gsap.set(splitRef.current,{opacity:1, delay:0.5})
gsap.fromTo(splitRef.current.querySelectorAll('.line'), {
    y:100,
   
},{
    y:0,
    opacity:1,
    duration:1.5,
    delay:!delay ? 0.3 : delay,
    ease: !ease ? 'back.out' : ease,
    stagger:{
        amount:0.3,
    },
    scrollTrigger:{
        trigger: splitRefCont.current,
        start:'top bottom',
        end:'bottom top',
    }
})

const handleResize = () => {
    split.revert()
    split = new SplitType(splitRef.current,{types: 'lines'})

split.lines.forEach(el => {
    let newDiv = document.createElement('div')
    newDiv.className = 'splitDiv'
    el.parentNode.insertBefore(newDiv, el) 
    newDiv.appendChild(el)
    console.log(el)
});

    gsap.set(splitRef.current.querySelectorAll('.line'), { opacity: 1, y: 0 })
}

window.addEventListener('resize', handleResize)

return () => {
    window.removeEventListener('resize', handleResize)
    splitRef.revert()
}

},[])
  return (
    <div  className={`${className}`} ref={splitRefCont}   >
        <h1 ref={splitRef} className='opacity-0' >{children}</h1>
    </div>
    
  )
}

export default SplitTextAnimation