import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutMe from "../components/AboutMe";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Footer from "../components/Footer";
import heroImg from "../assets/header.png";
import Contact from "../components/Contact";
import Ripple from "../components/Ripple";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

const bgImage = {
  backgroundImage: `url(${heroImg})`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
};

function Home() {
  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      effects: false,
    });
    return () => smoother.kill();
  }, []);
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="overflow-x-hidden relative min-h-screen   text-white bg-secondary-color">
            <div className="relative isolate overflow-hidden pb-[100px] ">
              <div
                style={bgImage}
                className="absolute bg-secondary-color inset-0 scale-105 blur-2xl"
              ></div>
              <div id="homes" className=" relative isolate ">
                <Navbar />
                <HeroSection />
              </div>
              <Ripple />
            </div>

            <main className="bg-secondary-color">
              <div id="abouts">
                <AboutMe />
              </div>
              <div id="skillss">
                <Skills />
              </div>

              {/* <Trying /> */}
              <div id="pro">
                <Projects />
              </div>
              <Contact />
            </main>
            <Footer />
            <Ripple fill="#1e3a5f" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
