'use client';
import gsap from 'gsap';
import React, { useRef } from 'react';

const Magnetic = ({ children, className }) => {
  const magnetCursorRef = useRef(null);

  const move = (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const magnetCursor = magnetCursorRef.current;
    const magnetCursorRect = magnetCursor.getBoundingClientRect();

    const posX = mouseX - magnetCursorRect.left;
    const posY = mouseY - magnetCursorRect.top;

    const centerX = magnetCursorRect.width / 2;
    const centerY = magnetCursorRect.height / 2;

    const deltaX = (posX - centerX) * 0.4;
    const deltaY = (posY - centerY) * 0.4;

    gsap.to(magnetCursor, {
      x: deltaX,
      y: deltaY,
      duration: 0.2,
    });
  };

  const leave = () => {
    gsap.to(magnetCursorRef.current, {
      x: 0,
      y: 0,
      duration: 0.2,
      ease: 'power3.out',
    });
  };

  return (
    <div
      className={`${className} cursor-pointer`}
      ref={magnetCursorRef}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </div>
  );
};

export default Magnetic;
