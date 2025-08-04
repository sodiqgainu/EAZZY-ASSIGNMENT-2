'use client';
import gsap from 'gsap';
import React, { useEffect, useRef } from 'react';


const Marquee = () => {
  const marqueeRef = useRef()
  const img1 = useRef();
  const img2 = useRef();
  const xPercent = useRef(0);
  const direction = useRef(-1);

  useEffect(() => {

    gsap.to(marqueeRef.current,{
      opacity:1,
      delay:1
    })

    const animate = () => {
      gsap.set(img1.current, { xPercent: xPercent.current });
      gsap.set(img2.current, { xPercent: xPercent.current });

      xPercent.current += direction.current * 0.1;

      if (xPercent.current <= -100) {
        xPercent.current = 0;
      }
      if(xPercent.current > 0) {
        xPercent.current = -100;
      }

      requestAnimationFrame(animate);
    };

    animate();
    // No dependencies needed
  }, []);

  return (
    <>
      <div className="bg-black p-4 md:block hidden opacity-0" ref={marqueeRef}>
        <div className="bg-black text-white flex items-center overflow-hidden relative ">

          <div className="flex pr-4" ref={img1}>
            <img src="/images/marqueeImg.png" alt="" className=" w-full" />
          </div>

          <div className="flex w-full absolute left-full top-0 pr-4" ref={img2}>
            <img src="/images/marqueeImg.png" alt="" className="" />
          </div>

        </div>
      </div>
    </>
  );
};

export default Marquee;
