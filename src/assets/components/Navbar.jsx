import React, { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Diamond from "./Diamond";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 border-b border-border-soft/20 backdrop-blur-md">
      <div className="flex justify-between items-center container py-3">
        {/* Logo */}
        <div className="flex items-center space-x-2 font-display">
          <Diamond size={24} />
          <span className="text-sm font-semibold text-text">Wonder Makers</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6 text-sm font-semibold text-text-muted">
            <li className="flex items-center space-x-2 text-text cursor-pointer">
              <Diamond size={10} />
              <span>Home</span>
            </li>
            <li className="hover:text-text transition cursor-pointer">Work</li>
            <li className="hover:text-text transition cursor-pointer">Services</li>
            <li className="hover:text-text transition cursor-pointer">About</li>
            <li className="hover:text-text transition cursor-pointer">Wonder Games</li>
          </ul>

          <button className="flex items-center gap-4 ps-5 pe-1 py-1 rounded-full bg-text text-white hover:shadow-glow transition cursor-pointer">
            <span className="text-sm font-semibold">Let's talk</span>
            <span className="bg-accent text-text h-9 w-9 rounded-full flex items-center justify-center">
              <IoIosArrowForward />
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-text text-xl"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border-soft px-6 py-6"
          >
            <ul className="flex flex-col space-y-5 text-text-muted font-semibold">
              <li className="flex items-center space-x-2 text-text">
                <Diamond size={10} />
                <span>Home</span>
              </li>
              <li>Work</li>
              <li>Services</li>
              <li>About</li>
              <li>Wonder Games</li>
            </ul>

            <button className="mt-6 w-full flex items-center justify-between px-5 py-3 rounded-full bg-text text-white">
              <span className="text-sm font-semibold">Let's talk</span>
              <span className="bg-accent h-9 w-9 rounded-full flex items-center justify-center">
                <IoIosArrowForward />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
