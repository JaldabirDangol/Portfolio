import { motion, type Variants } from "motion/react"
import ProjectCard from "./ProjectCard"
import { projects } from "@/data/projects"

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const ProjectSection = () => {
  return (
    <div className="py-12 px-4 text-stone-50 max-w-7xl mx-auto flex flex-col bg-stone-900 rounded-2xl shadow-lg mt-8">
      <hr className="border-stone-700 w-full mb-8" />

      <motion.h1
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-bold text-stone-50 text-center mb-4"
      >
        Recent Work
      </motion.h1>

      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-stone-300 text-lg text-center mb-10"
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
