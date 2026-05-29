import React from "react";

const About = () => {
  return (
   <section id="about" className="w-full py-20 ...">
      
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          About Me
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-lg leading-8 mb-6">
          I am a Full Stack Developer passionate about building modern,
          responsive, and scalable web applications using the MERN stack
          (MongoDB, Express, React, Node.js). I enjoy solving real-world
          problems and continuously improving my development skills by
          working on practical projects.
        </p>

        {/* Extra Info */}
        <p className="text-gray-400 text-md leading-7">
          I focus on writing clean, maintainable code and follow best practices
          used in industry-level applications. I am always eager to learn new
          technologies and improve my problem-solving abilities.
        </p>

      </div>
    </section>
  );
};

export default About;