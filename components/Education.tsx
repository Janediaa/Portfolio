"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="education" className="section">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="mb-4">Education</h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full mx-auto" />
          </motion.div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                className="flex gap-6 mb-8 last:mb-0"
              >
                {/* Timeline Dot */}
                <div className="flex flex-col items-center">
                  <motion.div
                    whileInView={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg"
                  >
                    <GraduationCap size={24} />
                  </motion.div>
                  {index < portfolioData.education.length - 1 && (
                    <div className="w-1 h-24 bg-gradient-to-b from-blue-600 to-slate-300 my-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pt-2 flex-1">
                  <div className="card mb-0">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-600 font-medium mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      <p className="text-sm text-slate-500">{edu.duration}</p>
                      <p className="text-sm font-medium text-slate-600">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
