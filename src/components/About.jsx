import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="w-56 h-56 bg-gray-100 flex items-center justify-center rounded-lg shadow-lg border-4 border-primary/20">
            <img
              src="/projects/195.png"
              alt="Vishal"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-primary tracking-tight">
            About Me
          </h2>
          <p className="mt-4 text-secondary leading-relaxed">
            I’m a passionate developer with experience in{" "}
            <span className="text-primary font-medium">React</span>,{" "}
            <span className="text-primary font-medium">.NET</span>,{" "}
            <span className="text-primary font-medium">Spring Boot</span>, and{" "}
            <span className="text-primary font-medium">Cloud</span>.  
            Currently interning at RBIS and building projects like this portfolio,
            YouTube channel, and web apps.
          </p>

          <ul className="mt-6 space-y-3 text-secondary">
            <li>✔ Internship @ RBIS</li>
            <li>✔ Skilled in Spring Boot, React, .NET Core Web API, SQL, Azure</li>
            <li>✔ Exploring Cloud & DevOps</li>
            <li>✔ Building projects & tutorials</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
