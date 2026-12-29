import { FaExternalLinkAlt } from "react-icons/fa";
import project1 from "/src/assets/projects/project01.png";
import project2 from "/src/assets/projects/project02.png";
import project3 from "/src/assets/projects/project03.png";
import project4 from "/src/assets/projects/project04.png";
const projects = [
  {
    id: 1,
    title: "DreamScripe",
    description: "interactive AI-powered platform for bilingual stories.",
    image: project1,
    demoUrl:
      "https://github.com/Amy-Dev0/child-story-to-animation-video/blob/main/README.md",
    tags: ["Python", "Php", "Sql"],
  },
  {
    id: 2,
    title: "Leon",
    description: "A modern portfolio website with clean UI design. ",
    image: project2,
    demoUrl: "https://amy-dev0.github.io/Leon/",
    tags: ["HTML", "CSS"],
  },
  {
    id: 3,
    title: "Kaspar",
    description: "A minimalist website for creative minds.",
    image: project3,
    demoUrl: "https://amy-dev0.github.io/Kaspar/",
    tags: ["HTML", "CSS"],
  },
  {
    id: 4,
    title: "Artify Ai",
    description: "Turn your ideas into art with AI.",
    image: project4,
    demoUrl: "https://artify-ai-bvw2.onrender.com/",
    tags: ["JavaScript", "Node.js", "Express.js"],
  },
];

function Projects() {
  return (
    <section id="projects" className="px-4 md:px-10 z-40 py-18 relative">
      <div className="mx-auto max-w-5xl ">
        <h2 className="text-main-text px-4 py-6 text-heading capitalize font-bold font-heading ">
          featured projects
          <span
            className="absolute top-36 left-1/9 sm:left-1/9  lg:left-1/9 2xl:left-1/6 translate-x-1/2
              w-25 h-[4px] bg-[#FFD95B] rounded-full -rotate-2"
          ></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl  hover:translate-y-3  group overflow-hidden border border-white/20 duration-500 bg-border-outline "
            >
              <div className="h-28  overflow-hidden">
                <img
                  className="w-full h-full  object-cover"
                  src={project.image}
                  alt={project.title}
                />
              </div>
              <div className="p-3 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-main-text font-semibold text-sm">
                    {project.title}
                  </h3>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-main-text hover:text-[#04a2f0] text-xs"
                  >
                    <FaExternalLinkAlt className="inline  " />
                  </a>
                </div>
                <p className="text-secondary-text text-xs leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap ml-3 mb-3 gap-1.5 ">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#2E6B8F]/50
                         text-[#A8D8F0] px-2 py-1 text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
