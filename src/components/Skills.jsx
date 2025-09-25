import React from "react";
import { motion } from "framer-motion";

// FontAwesome + Simple Icons
import { FaJava, FaCloud, FaDatabase, FaBug } from "react-icons/fa";
import {
  SiReact,
  SiDotnet,
  SiTailwindcss,
  SiDocker,
  SiMysql,
  SiSpringboot,
  SiHibernate,
} from "react-icons/si";

const skills = [
  { name: "React", icon: <SiReact className="text-blue-500 text-3xl" /> },
  { name: ".NET", icon: <SiDotnet className="text-purple-600 text-3xl" /> },
  { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-500 text-3xl" /> },
  { name: "Azure", icon: <FaCloud className="text-blue-500 text-3xl" /> },
  { name: "Docker", icon: <SiDocker className="text-sky-600 text-3xl" /> },
  { name: "MySQL", icon: <SiMysql className="text-orange-500 text-3xl" /> },
  { name: "Java", icon: <FaJava className="text-red-500 text-3xl" /> },
  { name: "Spring Boot", icon: <SiSpringboot className="text-green-600 text-3xl" /> },
  { name: "Hibernate", icon: <SiHibernate className="text-yellow-600 text-3xl" /> },
  { name: "EF Core", icon: <FaDatabase className="text-purple-500 text-3xl" /> },
  { name: ".NET Core Web API", icon: <SiDotnet className="text-indigo-600 text-3xl" /> },
  { name: "Manual Testing", icon: <FaBug className="text-pink-600 text-3xl" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto w-full text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-primary tracking-tight"
        >
          Skills
        </motion.h2>

        {/* Grid */}
        <motion.div
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.08 }}
              className="flex flex-col items-center bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
            >
              {skill.icon}
              <p className="mt-3 text-secondary font-medium">{skill.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
