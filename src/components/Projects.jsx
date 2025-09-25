import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    name: "University Event Management System",
    desc: "Developed a full-stack platform to manage university events where admins can post events and students can register.",
    img: "/projects/event.png",
    code: "https://github.com/VishalSonone/eventmanager-backend.git",
    demo: "https://eventmanagerment-deploy.onrender.com",
  },
    {
    name: "AgriConnect Portal",
    desc: "Platform for farmers to connect with buyers and access agricultural resources.",
    img: "/projects/agriconnect.png",
    code: "https://github.com/VishalSonone/AgriConnect_Project.git",
    demo: "#",
  },
  {
    name: "University Correspondence Portal",
    desc: "The portal supports role-based access (Admin, Clerk, Staff), inward/outward letter management, reporting, staff assignment, and email notifications.",
    img: "/projects/ucp2.png",
    code: "https://github.com/SevenStack-MCA2024/university-correspondence-portal.git",
    demo: "#",
  },
 


   {
    name: "Department Correspondence Portal",
    desc: "Built a full-stack system to manage inward/outward letters with role-based access for Admin, Clerk, and Staff.",
    img: "/projects/dcp2.png",
    code: "https://github.com/VishalSonone/DepartmentCorrespondencePortal-letterlog.git",
    demo: "#",
  },
  {
    name: "SmartStudy",
    desc: "SmartStudy is an intelligent study tracking application designed to help students monitor and improve their daily learning habits.",
    img: "/projects/smartstudy.png",
    code: "https://github.com/VishalSonone/SmartStudy.ML.git",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex items-center px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto w-full text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-primary tracking-tight"
        >
          Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              {/* Thumbnail with fixed aspect ratio */}
              <div className="aspect-video w-full overflow-hidden flex items-center justify-center bg-gray-100">
  <img
    src={proj.img}
    alt={proj.name}
    className="w-full h-full object-contain"
  />
</div>


              {/* Content */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold text-primary">{proj.name}</h3>
                <p className="mt-2 text-sm text-secondary flex-1">{proj.desc}</p>

                <div className="mt-4 flex gap-3">
                  <a
                    href={proj.code}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1 text-sm bg-primary text-white rounded-md hover:bg-primary-dark"
                  >
                    Code
                  </a>
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1 text-sm border border-secondary text-secondary rounded-md hover:bg-gray-100"
                  >
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
