import { useState } from "react"
import { IoChevronForwardCircle, IoChevronBackCircle } from "react-icons/io5"
import { FaGithub } from "react-icons/fa6"
import { FiExternalLink } from "react-icons/fi"
import { motion, type Variants } from "motion/react"
import type { Project } from "@/data/types"

interface ProjectCardProps {
  project: Project
  index: number
}

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { title, tagline, description, features, stack, images = [], githubUrl, liveUrl } = project
  const isImageOnRight = index % 2 === 0
  const [i, setI] = useState(0)

  const textVariants: Variants = {
    hidden: { opacity: 0, x: isImageOnRight ? -20 : 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  }

  const nextImage = () => setI((prev) => (prev + 1) % images.length)
  const prevImage = () => setI((prev) => (prev - 1 + images.length) % images.length)

  return (
    <div
      className={`flex flex-col md:flex-row w-full gap-8 my-8 items-stretch ${
        isImageOnRight ? "" : "md:flex-row-reverse"
      }`}
    >
      <motion.div
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col p-6 bg-gray-800 rounded-2xl flex-1 shadow-md border border-gray-700"
      >
        <h2 className="text-3xl md:text-4xl text-blue-300 font-bold pt-2">{title}</h2>
        <p className="text-cyan-400 font-medium mb-3">{tagline}</p>
        <p className="text-gray-200">{description}</p>

        <ul className="flex flex-wrap gap-2 mt-4" aria-label="Tech stack">
          {stack.map((tech) => (
            <li
              key={tech}
              className="text-xs font-medium px-3 py-1 rounded-full bg-gray-900 border border-gray-600 text-gray-200"
            >
              {tech}
            </li>
          ))}
        </ul>

        {features.length > 0 && (
          <>
            <p className="mt-4 font-semibold text-gray-100">Key Features:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}

        <div className="flex flex-wrap gap-4 mt-6">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 text-base font-medium text-white bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors duration-200 shadow-sm"
            >
              <FaGithub className="w-5 h-5" />
              GitHub
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 text-base font-medium text-white bg-cyan-600 rounded-lg hover:bg-cyan-700 transition-colors duration-200 shadow-sm"
            >
              <FiExternalLink className="w-5 h-5" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>

      <motion.div
        variants={imageVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="min-h-[260px] max-h-[400px] w-full flex-1 rounded-2xl overflow-hidden relative shadow-lg border border-gray-700"
      >
        {images.length > 0 ? (
          <>
            <img className="w-full h-full object-cover" src={images[i]} alt={`Screenshot ${i + 1} of ${title}`} />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full text-3xl hover:bg-black/80 transition-colors z-10"
                >
                  <IoChevronBackCircle />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full text-3xl hover:bg-black/80 transition-colors z-10"
                >
                  <IoChevronForwardCircle />
                </button>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-cyan-950">
            <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent text-center">
              {title}
            </p>
            <p className="text-gray-400 text-center">{tagline}</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default ProjectCard
