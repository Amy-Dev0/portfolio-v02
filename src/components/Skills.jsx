import htmlImage from "../assets/icons/html.png";
import cssImage from "../assets/icons/css.png";
import jsImage from "../assets/icons/js.png";
import reactImage from "../assets/icons/react.png";
import tailwindImage from "../assets/icons/tailwind.png";
import gitImage from "../assets/icons/github.png";

const skillsCard = [
  { name: "html", icon: htmlImage },
  { name: "css", icon: cssImage },
  { name: "javaScript", icon: jsImage },
  { name: "React", icon: reactImage },
  { name: "Tailwind", icon: tailwindImage },
  { name: "Git", icon: gitImage },
];

function Skills() {
  return (
    <>
      <section id="skills" className="px-6 relative pt-38 ">
        <div className="mx-auto max-w-4xl">
          <h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-heading text-main-text text-center tracking-wider pb-10 capitalize font-heading font-bold "
          >
            Tech Stack
          </h2>
          <span
            className="absolute top-49 left-1/5 sm:left-1/3  lg:left-2/5 translate-x-1/2
              w-25 h-[4px] bg-[#FFD95B] rounded-full -rotate-2"
          ></span>
          <div className="grid sm:grid-cols-3 sm:place-items-center justify-center items-center xl:grid-cols-6 gap-5">
            {skillsCard.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center justify-center
                 gap-3 bg-border-outline w-30 h-30 hover:size-35  duration-500 rounded-full"
              >
                <img
                  className="w-9 h-9  object-contain"
                  src={skill.icon}
                  alt={skill.name}
                />
                <span
                  className="text-main-text text-xs 
                       font-medium tracking-wider uppercase
                       text-center leading-tight"
                >
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Skills;
