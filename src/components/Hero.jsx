import React from "react";
import { motion } from "framer-motion";

const certifications = [
 
  { title: "Spring Boot & Java Certification", issuer: "QSpider Institute Pune", year: "2024" },
  { title: "Beta Testing", issuer: "TestYantra Software Solutions", year: "2024" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 bg-gray-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-semibold text-primary tracking-tight">
            Hi, I’m Vishal 👋
          </h1>
          <p className="mt-4 text-lg text-secondary leading-relaxed">
            Software Developer | Intern @ RBIS <br />
            Passionate about React, .NET, Spring Boot, and Cloud.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="/projects/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 bg-primary text-white rounded-md shadow hover:bg-primary-dark transition"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="px-5 py-2 border border-secondary text-secondary rounded-md hover:bg-gray-100 transition"
            >
              Contact
            </a>
          </div>
        </motion.div>

        {/* Right Side - Certifications */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid gap-4"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 * idx }}
              className="bg-white shadow-md rounded-lg p-4 border-l-4 border-primary hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-primary">{cert.title}</h3>
              <p className="text-sm text-secondary">
                {cert.issuer} • {cert.year}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
