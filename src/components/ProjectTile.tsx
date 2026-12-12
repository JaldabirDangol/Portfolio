import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react"
import { FaGithub } from "react-icons/fa6"
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectTileProps {
  project: Project
  index: number
  featured?: boolean
  className?: string
  onOpen: () => void
}

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.08 },
  }),
}

const SLIDE_MS = 3500

const ProjectTile = ({ project, index, featured = false, className, onOpen }: ProjectTileProps) => {
  const { title, tagline, stack, images = [], githubUrl, liveUrl } = project
  const reduceMotion = useReducedMotion()
  const [slide, setSlide] = useState(0)
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const onScreen = useInView(ref, { amount: 0.3 })
  const [tabVisible, setTabVisible] = useState(() => document.visibilityState === "visible")
  useEffect(() => {
    const update = () => setTabVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  const number = String(index + 1).padStart(2, "0")
  const chips = stack.slice(0, featured ? 6 : 4)

  // The feature tile cycles on its own; the others cycle while hovered.
  // Never cycle off screen or in a background tab: each change decodes a new image.
  const cycling =
    images.length > 1 && !reduceMotion && onScreen && tabVisible && (featured ? !hovered : hovered)
  useEffect(() => {
    if (!cycling) return
    const id = setInterval(() => setSlide((s) => (s + 1) % images.length), featured ? SLIDE_MS : 1600)
    return () => clearInterval(id)
  }, [cycling, featured, images.length])

  return (
    <motion.article
      ref={ref}
      custom={index}
      variants={tileVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl border border-stone-700 bg-stone-800",
        "min-h-[300px] transition-[border-color,translate] duration-300 hover:border-marigold-400/60 hover:-translate-y-1",
        featured && "min-h-[460px]",
        className,
      )}
    >
      {images.length > 0 ? (
        <div className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.img
              key={images[slide]}
              src={images[slide]}
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 from-35% via-stone-950/85 via-60% to-stone-950/10" />
        </div>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-marigold-500/15 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(68_64_60/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(68_64_60/0.35)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
          <span className="absolute right-5 top-2 select-none font-mono text-[7rem] font-bold leading-none text-stone-700/40 transition-colors duration-500 group-hover:text-marigold-400/20">
            {number}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-3 p-6">
        <span className="font-mono text-xs tracking-[0.2em] text-marigold-400">
          {number}
          {featured && " · FEATURED"}
        </span>
        <div>
          <h2 className={cn("font-bold text-stone-50", featured ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl")}>
            {title}
          </h2>
          <p className="mt-1 text-stone-300">{tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {chips.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-stone-600/80 bg-stone-950/70 px-2.5 py-1 font-mono text-[11px] text-stone-200 backdrop-blur-sm"
            >
              {tech}
            </li>
          ))}
          {stack.length > chips.length && (
            <li className="px-1 py-1 font-mono text-[11px] text-stone-400">+{stack.length - chips.length}</li>
          )}
        </ul>

        <div className="mt-1 flex items-center gap-2">
          {/* Stretched button: the whole tile opens the details; the links sit above it. */}
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-50 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-marigold-400"
          >
            View project
            <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <span className="flex-1" />
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on GitHub`}
              className="relative z-10 rounded-full p-2 text-stone-300 transition-colors hover:bg-stone-700/80 hover:text-stone-50"
            >
              <FaGithub className="h-5 w-5" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo`}
              className="relative z-10 rounded-full bg-marigold-400 p-2 text-stone-950 transition-colors hover:bg-marigold-300"
            >
              <FiExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-1.5" aria-hidden>
            {images.map((src, i) => (
              <span
                key={src}
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  i === slide ? "w-8 bg-marigold-400" : "w-3 bg-stone-500/70",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default ProjectTile
