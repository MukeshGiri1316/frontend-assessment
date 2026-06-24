import React from "react";
import { IoIosArrowForward } from "react-icons/io";

function Work() {
  return (
    <div className="px-4 sm:px-6">
      <div className="text-center">
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold mb-6 sm:mb-8">
          Work
        </h1>

        <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-5">
          Award-winning craft, technical reliability.
        </h3>

        <p className="w-full sm:w-[80%] md:w-[60%] lg:w-2/5 mx-auto text-xs sm:text-sm font-semibold text-text-muted">
          Recognized by platforms like Awwwards for visual excellence, our work
          is built to meet the technical demands of industry-leading brands.
        </p>
      </div>

      <div className="my-16 sm:my-24 w-full lg:w-4/5 mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-1.5">
        <div className="group relative rounded-2xl flex items-end h-[420px] sm:h-[520px] md:h-[600px] lg:h-[680px] sm:col-span-2 overflow-hidden cursor-pointer">
          <div className="absolute text-white z-20 top-1/2 left-1/2 h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 -translate-x-1/2 -translate-y-1/2 backdrop-blur-lg opacity-0 flex group-hover:opacity-100 justify-center items-center text-2xl sm:text-3xl rounded-full duration-300 bg-bg/15">
            <IoIosArrowForward />
          </div>

          <div className="absolute inset-0 z-10">
            <img
              src="/images/work1.webp"
              alt="work1"
              className="w-full h-full object-cover group-hover:scale-105 duration-700"
            />
          </div>

          <div className="mx-2 my-2 rounded-2xl relative flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 w-full z-20 text-white backdrop-blur-2xl">
            <span className="uppercase text-lg sm:text-xl md:text-2xl font-semibold">
              Avax.network
            </span>
            <button className="capitalize rounded-full border border-white text-xs sm:text-sm px-3 sm:px-5 py-1.5 sm:py-2">
              Company website
            </button>
          </div>
        </div>

        {[2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="group relative rounded-2xl flex items-end h-[350px] sm:h-[450px] md:h-[600px] overflow-hidden cursor-pointer"
          >
            <div className="absolute text-white z-20 top-1/2 left-1/2 h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 -translate-x-1/2 -translate-y-1/2 backdrop-blur-lg opacity-0 flex group-hover:opacity-100 justify-center items-center text-2xl sm:text-3xl rounded-full duration-300 bg-bg/15">
              <IoIosArrowForward />
            </div>

            <div className="absolute inset-0 z-10 overflow-hidden">
              <img
                src={`/images/work${i}.webp`}
                alt={`work${i}`}
                className="h-full w-full object-cover group-hover:scale-105 duration-700"
              />
            </div>

            <div className="mx-2 my-2 rounded-2xl relative flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 w-full z-20 text-white backdrop-blur-2xl">
              <span className="uppercase text-lg sm:text-xl md:text-2xl font-semibold">
                {i === 2 && "Dimenso student"}
                {i === 3 && "Cati.io"}
                {i === 4 && "Eppi"}
                {i === 5 && "Ubisoft might & magic fates"}
              </span>

              <button className="capitalize rounded-full border text-xs sm:text-sm px-3 sm:px-5 py-1.5 sm:py-2 border-white">
                {i === 2 && "Mobile app"}
                {i === 3 && "Web app"}
                {i === 4 && "Premium storefront"}
                {i === 5 && "Web3 app"}
              </button>
            </div>
          </div>
        ))}

        <div className="group relative rounded-2xl flex items-end h-[120px] sm:h-[150px] col-span-1 sm:col-span-2 overflow-hidden cursor-pointer">
          <div className="absolute inset-0 z-10 overflow-hidden">
            <img
              src="/images/work6.webp"
              alt="work6"
              className="object-cover h-full w-full"
            />
          </div>

          <div className="w-full h-full relative flex mx-2 rounded-2xl justify-center items-center px-4 sm:px-8 py-4 sm:py-6 z-20 text-white backdrop-blur-md text-center bg-bg/45 group-hover:bg-black/20 duration-200">
            <span className="uppercase text-base sm:text-lg md:text-xl font-semibold">
              See all work
            </span>

            <button className="absolute right-4 sm:right-10 rounded-full border border-white text-sm p-3 sm:p-5 group-hover:bg-white group-hover:text-text duration-200">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Work;
