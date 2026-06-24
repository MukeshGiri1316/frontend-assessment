"use client";

import React from "react";
import { motion } from "framer-motion";
import { AwardIcon } from "../../../components/AwardIcon";

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.20,
      delayChildren: 0.02,
    },
  },
};

const cardVariants = {
  initial: {
    y: 70,
  },
  animate: {
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Award() {
  return (
    <div className="relative py-20 my-10">
      {/* 🔵 Blob */}
      <div className="absolute -top-60 -left-60 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-accent opacity-60 rounded-full blur-3xl"></div>

      {/* 🧩 Cards */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: false, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
                   gap-4 w-[90%] sm:w-[80%] lg:w-2/3 mx-auto"
      >
        {/* Card 1 */}
        <motion.div
          variants={cardVariants}
          className="bg-white py-6 text-sm font-semibold 
                     flex flex-col justify-center items-center 
                     rounded-xl shadow-sm hover:shadow-md transition"
        >
          <svg viewBox="0 0 48 52" fill="none" width={34} height={100}>
            <path
              d="M25.9639 34.3394C30.7679 34.3394 34.6622 30.5245 34.6622 25.8186C34.6622 21.1127 30.7679 17.2979 25.9639 17.2979C21.16 17.2979 17.2656 21.1127 17.2656 25.8186C17.2656 30.5245 21.16 34.3394 25.9639 34.3394Z"
              fill="currentColor"
            />
            <path
              d="M36.2977 36.3888C33.6817 38.6952 30.2154 39.9765 26.4222 39.9765C24.4951 40.03 22.5773 39.6965 20.7868 38.9966C18.9962 38.2968 17.3709 37.2453 16.0108 35.9069C14.6506 34.5686 13.5846 32.9717 12.8782 31.2145C12.1717 29.4574 11.84 27.5772 11.9032 25.6898C11.9032 17.4252 17.8547 11.6593 26.4222 11.6593C30.15 11.6593 33.6817 12.8765 36.3631 15.1829L38.1943 16.7205L46.304 8.77632L44.2766 6.98247C39.3655 2.69152 33.0028 0.339921 26.4222 0.383656C11.38 0.383656 0.458063 11.0186 0.458063 25.6257C0.378141 28.9932 0.994105 32.3417 2.26896 35.47C3.54381 38.5983 5.45122 41.4418 7.87653 43.8296C10.3018 46.2174 13.195 48.1001 16.382 49.3647C19.5691 50.6292 22.9842 51.2495 26.4222 51.1881C33.2893 51.1881 39.6985 48.8176 44.4074 44.5252L46.3694 42.7314L38.1289 34.7872L36.2977 36.3888Z"
              fill="currentColor"
            />
          </svg>
          <span className="mt-2">Rated 5.0 on Clutch</span>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          variants={cardVariants}
          className="bg-white py-6 text-sm font-semibold 
                     flex flex-col justify-center items-center 
                     rounded-xl shadow-sm hover:shadow-md transition"
        >
          <AwardIcon />
          <span className="mt-2">10x awarded by Awwwards</span>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          variants={cardVariants}
          className="bg-white py-6 text-sm font-semibold 
                     flex flex-col justify-center items-center 
                     rounded-xl shadow-sm hover:shadow-md transition"
        >
          <svg viewBox="0 0 59 45" fill="none" width={50} height={100}>
            <path
              d="M16.985 44.7318C15.8811 44.7318 15.0106 44.5195 14.3737 44.0949C13.7368 43.6703 13.2698 43.182 12.9725 42.63C12.7178 42.078 12.5479 41.6959 12.463 41.4836L0.489257 6.77239C-0.0627252 4.98907 -0.147646 3.6728 0.234496 2.8236C0.616637 1.93194 1.7206 1.18888 3.54639 0.594442C4.73527 0.2123 5.69062 0.0424607 6.41245 0.0849228C7.17673 0.127382 7.7924 0.424603 8.25946 0.976586C8.76898 1.52857 9.21482 2.399 9.59696 3.58788L17.5582 27.217L24.2457 3.90634C24.3731 3.48173 24.5642 2.99344 24.8189 2.44146C25.1161 1.88948 25.5832 1.40119 26.2201 0.976586C26.857 0.551982 27.7487 0.33968 28.8951 0.33968C30.2114 0.33968 31.1879 0.573212 31.8248 1.04028C32.5042 1.50734 32.9713 2.01686 33.226 2.56884C33.4808 3.12082 33.6719 3.54542 33.7992 3.84264L40.5504 27.3443L48.448 3.65157C48.8301 2.46269 49.2547 1.59226 49.7218 1.04028C50.2313 0.445833 50.8682 0.106151 51.6325 0.0212296C52.4392 -0.0636896 53.4371 0.106151 54.6259 0.530752C55.8997 0.997813 56.7914 1.4861 57.3009 1.99563C57.8105 2.50515 58.0652 3.14205 58.0652 3.90634C58.1077 4.62816 57.9591 5.58351 57.6194 6.77239L45.6456 41.4836C45.5607 41.7383 45.3696 42.1417 45.0724 42.6937C44.8176 43.2032 44.3718 43.6703 43.7349 44.0949C43.1405 44.5195 42.2488 44.7318 41.0599 44.7318C39.9135 44.7318 39.0006 44.477 38.3212 43.9675C37.6419 43.458 37.1536 42.9272 36.8564 42.3752C36.6016 41.7808 36.4318 41.3774 36.3468 41.1651L29.0225 17.4087L21.6981 41.1651C21.6556 41.3774 21.4858 41.7808 21.1886 42.3752C20.8914 42.9697 20.4031 43.5216 19.7237 44.0312C19.0868 44.4982 18.1739 44.7318 16.985 44.7318Z"
              fill="currentcolor"
            ></path>
          </svg>
          <span className="mt-2">Awarded by Webaward</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Award;
