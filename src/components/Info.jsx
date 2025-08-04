import React from 'react';
import MotionLinks from './MotionLinks';

const Info = () => {
  return (
    <div className=" flex-1  text-[0.8em] gap-[2rem] w-full lg:w-auto md:w-full flex lg:justify-start md:justify-between justify-between items-center ">
      <div className="flex gap-2 lg:flex-row  md:flex-col flex-col">
        <h2 className="genBold">Text</h2>
        <p className="genReg">Jakob Gronberg</p>
      </div>

      <div className="flex gap-2 lg:flex-row  md:flex-col flex-col">
        <h2 className="genBold">Date</h2>
        <p className="genReg">16. March 2022</p>
      </div>

      <div className="flex gap-2 lg:flex-row  md:flex-col flex-col">
        <h2 className="genBold">Duration</h2>
        <p className="genReg">1Min</p>
      </div>
    </div>
  );
};

export default Info;
