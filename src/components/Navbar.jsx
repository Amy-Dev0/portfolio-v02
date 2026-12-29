import { motion } from "motion/react";
import { SlideBottom } from "../utility/animation";
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";
import MobileNavbar from "./MobileNavbar";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { gsap } from "gsap";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleScroll = (e, target) => {
    e.preventDefault();
    ScrollSmoother.get()?.scrollTo(target, true, "top top");
    setIsOpen(false);
  };
  return (
    <>
      <nav>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden absolute z-50 text-2xl pt-5 text-main-text top-5 right-4"
        >
          <CiMenuBurger size={30} />
        </button>
        <div className="sm:flex hidden  flex-row mt-6 py-4 md:py-8 text-xs md:text-lg justify-center items-center z-20 font-light relative gap-10 sm:gap-30 ">
          <motion.a
            variants={SlideBottom(0)}
            initial="hidden"
            animate="visible"
            href="#about"
            onClick={(e) => handleScroll(e, "#about")}
          >
            About
          </motion.a>
          <motion.a
            variants={SlideBottom(0.2)}
            initial="hidden"
            animate="visible"
            href="#skills"
            onClick={(e) => handleScroll(e, "#skills")}
          >
            Skills
          </motion.a>
          <motion.a
            variants={SlideBottom(0.4)}
            initial="hidden"
            animate="visible"
            href="#projects"
            onClick={(e) => handleScroll(e, "#projects")}
          >
            Projects
          </motion.a>
          <motion.a
            variants={SlideBottom(0.6)}
            initial="hidden"
            animate="visible"
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
          >
            Contact
          </motion.a>
        </div>
      </nav>
      <MobileNavbar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        handleScroll={handleScroll}
      />
    </>
  );
}

export default Navbar;
