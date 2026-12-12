import { useState } from "react"
import { motion, type Variants } from "motion/react"
import ProjectTile from "./ProjectTile"
import ProjectDialog from "./ProjectDialog"
import { projects } from "@/data/projects"
import type { Project } from "@/data/types"

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

/**
 * Bento layout on large screens: the first project is the feature tile and
 * the rest fill around it. Projects past the fifth get half-width tiles.
 */
const LAYOUT = [
  "md:col-span-2 lg:col-span-4 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
]

const ProjectSection = () => {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <div className="py-12 px-4 text-stone-50 max-w-7xl mx-auto flex flex-col bg-stone-900 rounded-2xl shadow-lg mt-8">
      <hr className="border-stone-700 w-full mb-8" />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 px-1">
        <div>
          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-marigold-400 mb-3"
          >
            Selected projects
          </motion.p>
          <motion.h1
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold text-stone-50"
          >
            Recent Work
          </motion.h1>
        </div>
        <motion.p
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-stone-400 md:text-right max-w-sm"
        >
          Things I have designed, built and shipped. Open any project for screenshots and details.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[minmax(330px,auto)] gap-4">
        {projects.map((project, index) => (
          <ProjectTile
            key={project.title}
            project={project}
            index={index}
            featured={index === 0}
            className={LAYOUT[index] ?? "lg:col-span-3"}
            onOpen={() => setOpen(project)}
          />
        ))}
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </div>
  )
}

export default ProjectSection
