import { useState } from "react";
import SingleSkill from "./SingleSkill";
import {
  SiJavascript, SiTypescript, SiHtml5, SiCss3, SiReact, SiRedux,
  SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
  SiGit, SiGithub, SiPostman, SiVercel, SiPrisma
} from "react-icons/si";
import { motion } from "framer-motion";

const Skills = () => {
  const [selected, setSelected] = useState("All Skills");

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const outerDivVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const buttonContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const buttonItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const skillContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const skillItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
  };

  const skillHeadings = [
    { name: "All Skills" },
    { name: "Programming Languages" },
    { name: "Frontend" },
    { name: "Backend" },
    { name: "Databases" },
    { name: "Tools & Platform" },
  ];

  const allSkills = [
    { name: "JavaScript", icon: <SiJavascript className="w-14 h-14 text-yellow-300" />, category: "Programming Languages" },
    { name: "TypeScript", icon: <SiTypescript className="w-14 h-14 text-blue-500" />, category: "Programming Languages" },
    { name: "HTML", icon: <SiHtml5 className="w-14 h-14 text-orange-500" />, category: "Frontend" },
    { name: "CSS", icon: <SiCss3 className="w-14 h-14 text-blue-400" />, category: "Frontend" },
    { name: "React", icon: <SiReact className="w-14 h-14 text-sky-400" />, category: "Frontend" },
    { name: "Redux", icon: <SiRedux className="w-14 h-14 text-purple-500" />, category: "Frontend" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="w-14 h-14 text-cyan-400" />, category: "Frontend" },
    { name: "Node.js", icon: <SiNodedotjs className="w-14 h-14 text-green-600" />, category: "Backend" },
    { name: "Express.js", icon: <SiExpress className="w-14 h-14 text-gray-300" />, category: "Backend" },
    { name: "MongoDB", icon: <SiMongodb className="w-14 h-14 text-green-500" />, category: "Databases" },
    { name: "PostgreSQL", icon: <SiPostgresql className="w-14 h-14 text-blue-600" />, category: "Databases" },
    { name: "Git", icon: <SiGit className="w-14 h-14 text-orange-400" />, category: "Tools & Platform" },
    { name: "GitHub", icon: <SiGithub className="w-14 h-14 text-gray-100" />, category: "Tools & Platform" },
    { name: "Postman", icon: <SiPostman className="w-14 h-14 text-orange-500" />, category: "Tools & Platform" },
    { name: "Vercel", icon: <SiVercel className="w-14 h-14 text-white" />, category: "Tools & Platform" },
    { name: "Prisma", icon: <SiPrisma className="w-14 h-14 text-teal-500" />, category: "Databases" },
  ];

  const filteredSkills =
    selected === "All Skills"
      ? allSkills
      : allSkills.filter((skill) => skill.category === selected);

  return (
    <motion.div
      variants={outerDivVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="w-full max-w-7xl mx-auto py-12 px-4 bg-gray-900 rounded-2xl shadow-lg mt-8"
    >
      <motion.h1
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-white text-5xl md:text-6xl font-bold text-center mb-4"
      >
        Technical Skills
      </motion.h1>

      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-gray-300 text-lg md:text-xl text-center mt-2 mb-10"
      >
        Technologies and frameworks I work with
      </motion.p>

      <motion.div
        variants={buttonContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex justify-center gap-4 flex-wrap py-6 px-2 md:px-0 mb-8" 
      >
        {skillHeadings.map((item) => (
          <motion.button
            key={item.name}
            variants={buttonItemVariants}
            onClick={() => setSelected(item.name)}
            className={`px-6 py-2 rounded-full text-white font-medium transition-all duration-300 ease-in-out 
              ${selected === item.name 
                ? "bg-cyan-600 hover:bg-cyan-700 shadow-md" 
                : "bg-gray-700 hover:bg-gray-600 border border-gray-600" 
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500`}
          >
            {item.name}
          </motion.button>
        ))}
      </motion.div>

      <motion.div
        variants={skillContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6"
      >
        {filteredSkills.map((skill) => (
          <motion.div key={skill.name} variants={skillItemVariants}>
            <SingleSkill skill={skill} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Skills;