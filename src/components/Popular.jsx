import React from 'react';
import Line from './Line';

const Popular = () => {
  return (
    <div>
      <div>
        <div className="flex gap-5 genBold mb-6 ">
          <span className="">01</span>
          <div className="flex flex-col gap-2">
            <h1>Street art festival</h1>
            <div className="flex gap-3">
              <small className="text-sm genSemi">Text</small>
              <small className="genLight">Christopher vaccaro</small>
            </div>
          </div>
        </div>
        <Line />
      </div>


     <div className='mt-6'>
        <div className="flex gap-5 genBold mb-6 ">
          <span className="">02</span>
          <div className="flex flex-col gap-2">
            <h1>Hope dies fast</h1>
            <div className="flex gap-3">
              <small className="text-sm genSemi">Text</small>
              <small className="genLight">Anne Henry</small>
            </div>
          </div>
        </div>
        <Line />
      </div>

       <div className='mt-6'>
        <div className="flex gap-5 genBold mb-6 ">
          <span className="">03</span>
          <div className="flex flex-col gap-2">
            <h1>Artist who want to rise above</h1>
            <div className="flex gap-3">
              <small className="text-sm genSemi">Text</small>
              <small className="genLight">Anna Nelson</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popular;
