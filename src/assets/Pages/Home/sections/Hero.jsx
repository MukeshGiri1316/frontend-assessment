import React from "react";
import { IoIosArrowDown } from "react-icons/io";

function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col justify-around overflow-hidden px-4 sm:px-6">
      <div
        className="pointer-events-none absolute 
                      -top-40 -right-40 sm:-top-56 sm:-right-56 md:-top-64 md:-right-64 
                      w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] md:w-[400px] md:h-[400px] 
                      bg-accent opacity-50 rounded-full blur-2xl"
      ></div>

      <div
        className="z-10 flex flex-col font-semibold text-text opacity-90 uppercase text-center
                   text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-tight"
      >
        <span>High-end design.</span>
        <span>Crafted code.</span>
      </div>

      <div
        className="z-10 flex flex-col space-y-6 
                   w-full sm:w-[80%] md:w-[60%] lg:w-[40%]
                   text-xs sm:text-sm font-semibold text-text tracking-wide 
                   mx-auto text-center items-center"
      >
        <p>
          We are a digital product studio for teams who see design and
          engineering as their competitive advantage. From flagship websites to
          scalable applications, we build products where world-class aesthetics
          meet robust infrastructure.
        </p>

        <button
          className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full 
                     flex justify-center items-center 
                     hover:bg-bg hover:text-white 
                     cursor-pointer duration-150"
        >
          <IoIosArrowDown />
        </button>
      </div>
    </div>
  );
}

export default Hero;
