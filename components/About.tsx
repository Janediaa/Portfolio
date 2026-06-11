"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function About() {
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
    <section
      id="about"
      className="section bg-gradient-to-br from-slate-50 to-slate-100"
    >
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="mb-4">About Me</h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full mx-auto" />
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="text-center text-lg text-slate-600 max-w-3xl mx-auto mb-16 leading-relaxed"
          >
            {portfolioData.personal.bio}
          </motion.p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="card text-center"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className="text-slate-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
