import React from "react";

const Projects = () => {
  const projectData = [
    {
      title: "ResourceHub",
      description: "MERN stack platform for academic resource sharing.",
      github: "#",
      live: "#",
    },
    {
      title: "Campus Carvings",
      description: "Food stall management & ordering system.",
      github: "#",
      live: "#",
    },
    {
      title: "Portfolio Website",
      description: "Personal developer portfolio built with React.",
      github: "#",
      live: "#",
    },
  ];

  return (
   <section id="projects" className="w-full py-20 ...">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projectData.map((project, index) => (
            <div
              key={index}
              className="border border-gray-700 p-6 rounded-xl hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-cyan-400">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex justify-between">
                <a
                  href={project.github}
                  className="text-sm border border-white px-3 py-1 rounded hover:bg-white hover:text-black transition"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="text-sm border border-cyan-400 px-3 py-1 rounded hover:bg-cyan-400 hover:text-black transition"
                >
                  Live
                </a>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;