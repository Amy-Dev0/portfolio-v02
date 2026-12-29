import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
const socialIcons = [
  {
    name: "email",
    icon: <SiGmail />,
    url: "mailto:aminamohammedcs@gmail.com",
  },
  {
    name: "linkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/amina-issa",
  },
  {
    name: "github",
    icon: <FaGithub />,
    url: "https://github.com/Amy-Dev0?tab=repositories",
  },
];

function Footer() {
  return (
    <>
      <section className="py-12 ">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center sm:justify-start sm:mx-10 justify-center gap-5 flex-row ">
            {socialIcons.map((social) => {
              return (
                <a
                  key={social.name}
                  className="relative z-60 flex w-10 h-10 items-center justify-center  p-2 border border-main-text bg-border-outline rounded-full  "
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="text-lg ">{social.icon}</span>
                </a>
              );
            })}
          </div>
          <div className="flex z-70 flex-wrap py-5 items-center sm:justify-start sm:mx-4 justify-center text-secondary-text relative text-xs capitalize ">
            <p>© 2026 Amina Issa. all rights reserved </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
