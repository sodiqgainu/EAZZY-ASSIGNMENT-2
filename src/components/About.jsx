'use client';
import React from 'react';
import SplitTextAnimation from './SplitTextAnimation';
import Info from './Info';
import Magnetic from './Magnetic';


const About = () => {
  return (
    <>
    <section className="  flex gap-4 md:flex-row w-full justify-between my-[5rem] mt-[6rem] flex-col">
      <div className="w-full">
        <SplitTextAnimation className="lg:text-[4.7vw] md:text-[6vw] text-[7vw]  text-left  w-full uppercase genSemi">
          don't close your eyes
        </SplitTextAnimation>
      </div>

      <div className="w-full">
        <div>
          <SplitTextAnimation className="genReg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu
            felis bibendum ut. Porttitor leo a diam.
          </SplitTextAnimation>

          <div className='flex lg:flex-row flex-col items-center justify-between gap-4 md:mt-[4rem] mt-[2rem]'>
            
            <Info/>

{/* label button */}

             <Magnetic className='genReg border text-[0.8em] rounded-full p-2 flex-shrink-0 lg:w-auto w-full'>
                <h1>LABEL</h1>
             </Magnetic>

          </div>
        </div>
      </div>
    </section>

    </>
  );
};

export default About;
