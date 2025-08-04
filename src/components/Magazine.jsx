'use client';
import React, { useRef } from 'react';
import SplitTextAnimation from './SplitTextAnimation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Button from './Button';
import Popular from './Popular';
import InputBox from './InputBox';

const Magazine = () => {
  const magazineImg = useRef();

  useGSAP(() => {
    gsap.to(
      magazineImg.current,

      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        ease: 'power3.inOut',
        duration: 1.5,
        delay: 1,
        scrollTrigger: {
          trigger: magazineImg.current,
          start: 'top 80%',
          end: 'bottom top',
        },
      }
    );
  });

  return (
    <>
      <aside className="">
        <div>
          <SplitTextAnimation
            ease="power3.inOut"
            className="genSemi text-[0.9rem]"
          >
            PRINTMAGAZINE
          </SplitTextAnimation>

          <SplitTextAnimation
            ease="power3.inOut"
            className="genSemi md:text-[3rem]  text-[2rem] leading-relaxed"
          >
            03/2022
          </SplitTextAnimation>
        </div>

        <div className="mt-[2rem] relative w-full maga-img" ref={magazineImg}>
          <img
            src="/images/fyrreImg.png"
            className="w-full h-full object-cover"
            alt=""
          />
          <div className="border border-green-800 w-full">
            <SplitTextAnimation
              delay={1}
              ease="power3.inOut"
              className="absolute inset-x-6 inset-y-6   text-white  lg:text-5xl md:text-4xl  text-6xl genSemi"
            >
              FYRRE
            </SplitTextAnimation>
            <SplitTextAnimation
              delay={1}
              ease="power3.inOut"
              className=" absolute  text-white  lg:text-xl md:text-lg text-xl genSemi  inset-x-6 inset-y-20  "
            >
              MAGAZIN
            </SplitTextAnimation>
          </div>

          <div>
            <SplitTextAnimation
              ease="power3.inOut"
              className="absolute text bottom-8 text-white left-[28px]"
            >
              03/2022
            </SplitTextAnimation>
          </div>
        </div>

        <Button className="mt-5 uppercase genReg text-sm p-3 hover:scale-[1.1] transition-all duration-300 cursor-pointer">
          Button
        </Button>

        <div>
          <h2 className="my-[2rem]   text-sm genSemi">MOST POPULAR</h2>
        </div>

        <Popular />

        <InputBox />
      </aside>
    </>
  );
};

export default Magazine;
