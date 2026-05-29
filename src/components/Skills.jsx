import React from "react";

const Skills = () => {
  const frontend = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];
  const backend = ["Node.js", "Express.js"];
  const database = ["MongoDB"];
  const tools = ["Git", "GitHub", "Vite", "VS Code"];

  return (
    <section id="skills" className="w-full py-20 ...">
      
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Skills
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10 text-left">

          {/* Frontend */}
          <div className="p-6 border border-gray-700 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Frontend
            </h3>
            <ul className="space-y-2 text-gray-300">
              {frontend.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

          {/* Backend */}
          <div className="p-6 border border-gray-700 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-green-400">
              Backend
            </h3>
            <ul className="space-y-2 text-gray-300">
              {backend.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

          {/* Database */}
          <div className="p-6 border border-gray-700 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-yellow-400">
              Database
            </h3>
            <ul className="space-y-2 text-gray-300">
              {database.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="p-6 border border-gray-700 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-pink-400">
              Tools
            </h3>
            <ul className="space-y-2 text-gray-300">
              {tools.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;