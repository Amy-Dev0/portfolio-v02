import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import contact from "../assets/contact.png";
import { FaArrowRightLong } from "react-icons/fa6";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");
  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      )
      .then(() => {
        setStatus("Message sent successfully");
        form.current.reset();
      })
      .catch((error) => {
        console.log("EmailJS Error:", error);
        setStatus("Something went wrong.");
      });
  };
  return (
    <>
      <section id="contact" className="py-18 px-8">
        <div className="flex flex-row justify-between mx-auto max-w-5xl items-center ">
          <form ref={form} onSubmit={sendEmail}>
            <h2 className="font-bold text-center sm:text-justify tracking-wider sm:ml-6 text-main-text  py-6 text-2xl sm:text-4xl capitalize  font-heading ">
              Keep in touch
            </h2>
            <div className="flex flex-wrap mx-3 mb-2">
              <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0 ">
                <input
                  className="rounded-xl px-6 w-full focus:outline-none  border  focus:border-border-outline py-2 bg-[#DDECF1] text-black "
                  type="text"
                  name="from_name"
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="w-full md:w-1/2 px-3">
                <input
                  className="rounded-xl px-6 py-2 w-full focus:outline-none  border  focus:border-border-outline  bg-[#DDECF1] text-black "
                  type="email"
                  name="from_email"
                  required
                  placeholder="Your Email"
                />
              </div>
            </div>
            <div className="flex flex-wrap p-3  sm:mx-auto">
              <div className="w-full sm:px-3  ">
                <textarea
                  className="text-black px-6 py-2 capitalize focus:outline-none  border  focus:border-border-outline rounded-xl w-full bg-[#DDECF1]"
                  placeholder="your message"
                  rows={4}
                  required
                  name="from_message"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-center  items-center mx-3 mb-3">
              <button
                type="submit"
                className="flex flex-row  justify-center  gap-5 items-center cursor-pointer  text-secondary-color bg-amber-300 border border-border-outline w-full px-6  py-2  rounded-full"
              >
                <h3 className="font-bold text-lg">Send Message</h3>
                <span className="mt-1">
                  <FaArrowRightLong />
                </span>
              </button>
            </div>
          </form>
          <img
            className="w-90 hidden md:block rounded-4xl mr-10 h-90"
            src={contact}
            alt="contact us"
          />
        </div>
      </section>
    </>
  );
}

export default Contact;
