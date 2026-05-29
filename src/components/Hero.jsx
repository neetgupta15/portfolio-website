import React from "react";
import { LINKS } from "../config/links";

const Hero = () => {
  return (
   <section id="home" className="min-h-screen ...">
      
      {/* Intro Text */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Hi, I'm Neet Gupta 👋
      </h1>

      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
        A passionate Full Stack Developer building modern, scalable web applications using MERN stack.
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">

        {/* LinkedIn */}
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noreferrer"
          className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition transform hover:scale-105 duration-200"
        >
          LinkedIn
        </a>

        {/* GitHub */}
        <a
          href={LINKS.github}
          target="_blank"
          rel="noreferrer"
          className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition transform hover:scale-105 duration-200"
        >
          GitHub
        </a>

        {/* Email */}
        <a
          href={LINKS.email}
          className="border border-green-400 px-6 py-3 rounded-xl hover:bg-green-400 hover:text-black transition transform hover:scale-105 duration-200"
        >
          Email Me
        </a>

      </div>
    </section>
  );
};

export default Hero;