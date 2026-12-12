import { motion, type Variants } from "motion/react"
import ProjectCard from "./ProjectCard"
import { projects } from "@/data/projects"

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const ProjectSection = () => {
  return (
    <div className="py-12 px-4 text-white max-w-7xl mx-auto flex flex-col bg-gray-900 rounded-2xl shadow-lg mt-8">
      <hr className="h-[2px] bg-gray-700 w-full mb-8" />

      <motion.h1
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent text-center mb-4"
      >
        Recent Work
      </motion.h1>

      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-gray-300 text-lg text-center mb-10"
      >
        A collection of projects I have worked on.
      </motion.p>

      {projects.map((project, index) => (
        <ProjectCard key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}

export default ProjectSection
