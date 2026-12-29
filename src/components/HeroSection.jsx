import { FaArrowDown } from "react-icons/fa6";
import myCv from "../assets/files/Amina_Cv.pdf";
function HeroSection() {
  return (
    <>
      <section id="home" className=" flex  justify-center py-32 sm:py-24 ">
        <div className="relative text-center justify-center items-center  mx-auto text-[#ddd]">
          <div className="relative max-w-xs sm:max-w-lg  ">
            <h1 className="header text-4xl sm:text-6xl mb-3 font-bold text-main-text font-heading ">
              Amina <span className="text-secondary">issa</span>
            </h1>
            <div className="max-w-xs mb-5">
              <p className="text-sm sm:text-base font-extralight capitalize font-body tracking-wide text-main-text ">
                crafting attractive, motion, responsive software applications
                and systems
              </p>
            </div>
            <div className="flex text-md justify-center items-center font-body">
              <a href={myCv} download="Amina Cv" target="_blank">
                <button
                  type="button"
                  className="flex gap-2  cursor-pointer bg-[#FFD95B] hover:translate-y-2 duration-100 hover:shadow-2xl shadow-border-outline text-secondary-color font-bold   px-8 py-3 rounded-3xl"
                >
                  <span className="text-md">Download CV</span>
                  <FaArrowDown className="size-5" />
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
