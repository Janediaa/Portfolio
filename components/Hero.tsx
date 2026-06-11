"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  const techStack = [
    "Python",
    "C",
    "C++",
    "FastAPI",
    "Flask",
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Avatar Circle */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-8"
        >
          <Image
            src="/resume_pic.jpg"
            alt="Aadi Jain"
            width={128}
            height={128}
            priority
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg"
            />
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-4"
        >
          {portfolioData.personal.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold gradient-text mb-2"
        >
          {portfolioData.personal.title}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-slate-600 mb-6"
        >
          {portfolioData.personal.subtitle}
        </motion.p>

        {/* Location */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-slate-500 mb-8"
        >
          📍 {portfolioData.personal.location}
        </motion.p>

        {/* Tech Stack Badges */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-10">
          {techStack.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <button
            className="btn-primary gap-2 justify-center"
            onClick={() => window.open("/Aadi_Jain_Resume_New.pdf", "_blank")}
          >
            <Download size={20} />
            Download Resume
          </button>
          <Link href="#contact" className="btn-secondary gap-2 justify-center">
            Contact Me
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex gap-4 justify-center">
          <Link
            href={portfolioData.social[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="GitHub"
          >
            <Github
              size={24}
              className="text-slate-700 group-hover:text-white transition-colors"
            />
          </Link>
          <Link
            href={portfolioData.social[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="LinkedIn"
          >
            <Linkedin
              size={24}
              className="text-slate-700 group-hover:text-white transition-colors"
            />
          </Link>
          <Link
            href={portfolioData.social[2].url}
            className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="Email"
          >
            <Mail
              size={24}
              className="text-slate-700 group-hover:text-white transition-colors"
            />
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        
      </motion.div>
    </section>
  );
}
