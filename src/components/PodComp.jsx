import React from 'react';
import SplitTextAnimation from './SplitTextAnimation';
import { FaPodcast } from 'react-icons/fa';

const PodComp = ({ img, duration, episode, desc, date }) => {
  return (
    <div className="border border-gray-500 p-[2rem] ">
      <div className="h-full w-full">
        <div className="w-full relative hover:scale-[1.1] transition-all duration-300 cursor-pointer">
          <img src={img} className="w-full object-cover h-80" alt="" />
          <div>
            <h2 className="text-4xl absolute inset-x-6 text-white genSemi inset-y-6">
              FYRRE
            </h2>
            <span className="text-xl absolute inset-x-6 text-white genReg inset-y-16">
              PODCAST
            </span>
            <span className="text-xl absolute bottom-4 inset-x-6 text-white genReg  genSemi">
              {episode}
            </span>
            <div className="absolute bottom-4 right-6">
              <FaPodcast className="text-white" />
            </div>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="genBold text-[1.3rem]">
            {desc}
          </h2>
        </div>

        <div className="flex gap-5 mt-[3rem]">
          <div className="flex gap-2">
            <small className="genSemi">Date</small>
            <small className="genLight">{date}</small>
          </div>
          <div className="flex gap-2 ">
            <small className="genSemi">Duration</small>
            <small className="genLight">{duration}</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PodComp;
