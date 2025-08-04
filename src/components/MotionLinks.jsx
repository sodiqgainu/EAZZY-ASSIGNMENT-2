import { useRef } from "react";
import gsap from "gsap";

const MotionLinks = ({ children, className }) => {
  const span1 = useRef();
  const span2 = useRef();

  const animate = () => {
    const tl = gsap.timeline();

    tl.to(span1.current, {
      y: -30,
      duration: 0.5,
    });

    tl.to(
      span2.current,
      {
        y: 0,
        duration: 0.5,
      },
      '0'
    );
  };

  const leave = () => {
    const tl = gsap.timeline();

    tl.to(span1.current, {
      y: 0,
      duration: 0.5,
    });

    tl.to(
      span2.current,
      {
        y: 30,
        duration: 0.5,
      },
      '0'
    );
  };

  return (
    <div
      className={`${className} relative overflow-hidden  cursor-pointer`}
      onMouseOver={animate}
      onMouseLeave={leave}
    >
      <span className="span translate-y-0" ref={span1}>
        {children}
      </span>
      <span className="span absolute inset-0 translate-y-[30px]" ref={span2}>
        {children}
      </span>
    </div>
  );
};

export default MotionLinks;
