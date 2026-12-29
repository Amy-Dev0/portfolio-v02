import aboutImg from "../assets/about01.png";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(SplitText, ScrollTrigger);

const avtarImg = {
  backgroundImage: `url(${aboutImg})`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
  position: "relative",
};

function AboutMe() {
  useGSAP(() => {
    let split = SplitText.create(".content", { type: "lines" });
    gsap.from(split.lines, {
      opacity: 0,
      duration: 1,
      ease: "sine.Out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: ".content",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });
    return () => split.revert();
  });
  return (
    <>
      <section id="about" className=" py-18 mt-18 ">
        <div className="text-center  relative mx-auto max-w-sm justify-center items-center md:max-w-3xl flex flex-row gap-5">
          <div
            id="avt"
            style={avtarImg}
            className="bg-[#2E6B8F] hidden md:block md:ml-4 rounded-abt  w-80 h-100 "
          ></div>
          <div>
            <span
              className="absolute hidden md:block top-12 right-2/9 md:right-2/7 -translate-x-1/2
              w-32 h-[4px] bg-[#FFD95B] rounded-full -rotate-2"
            ></span>
            <h2 className="text-4xl pb-5 md:text-justify text-center capitalize tracking-wide text-main-text font-bold font-heading">
              about me
            </h2>
            <p className="content max-w-xl mt-2 justify-center text-center items-center md:text-justify sm:px-0 px-5   font-body text-xs sm:text-lg text-secondary-text leading-relaxed">
              Ambitious Software Developer with professional experience across
              the full Software Development Life Cycle (SDLC), including design,
              implementation, and testing. Influential team player and quick
              learner, adept at cultivating positive relationships. <br /> Known
              for strong team collaboration while consistently delivering on
              time and upholding high-quality standards. Creative problem
              solver, experienced in creating high-quality, clean, scalable, and
              reusable code.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export default AboutMe;
