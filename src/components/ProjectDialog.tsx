import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { FaGithub } from "react-icons/fa6"
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiX } from "react-icons/fi"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectDialogProps {
  project: Project | null
  onClose: () => void
}

const ProjectDialog = ({ project, onClose }: ProjectDialogProps) => {
  return (
    <AnimatePresence>
      {project && <DialogBody key={project.title} project={project} onClose={onClose} />}
    </AnimatePresence>
  )
}

const DialogBody = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const { title, tagline, description, features, stack, images = [], githubUrl, liveUrl } = project
  const [i, setI] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const go = (step: number) => setI((prev) => (prev + step + images.length) % images.length)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (images.length > 1 && e.key === "ArrowRight") setI((p) => (p + 1) % images.length)
      if (images.length > 1 && e.key === "ArrowLeft") setI((p) => (p - 1 + images.length) % images.length)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [images.length, onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-900 text-stone-50 shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 rounded-full bg-stone-950/70 p-2 text-stone-200 backdrop-blur transition-colors hover:bg-stone-800 hover:text-stone-50"
        >
          <FiX className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          {images.length > 0 && (
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-stone-700 bg-stone-950">
              <AnimatePresence initial={false}>
                <motion.img
                  key={images[i]}
                  src={images[i]}
                  alt={`Screenshot ${i + 1} of ${title}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-stone-950/70 p-2.5 text-stone-50 backdrop-blur transition-colors hover:bg-stone-800"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-stone-950/70 p-2.5 text-stone-50 backdrop-blur transition-colors hover:bg-stone-800"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-stone-950/70 px-3 py-2 backdrop-blur">
                    {images.map((src, n) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setI(n)}
                        aria-label={`Show screenshot ${n + 1}`}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300",
                          n === i ? "w-7 bg-marigold-400" : "w-2.5 bg-stone-400/70 hover:bg-stone-300",
                        )}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:p-8">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
              <p className="mb-4 mt-1 font-medium text-marigold-400">{tagline}</p>
              <p className="leading-relaxed text-stone-300">{description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-marigold-400 px-5 py-2 font-medium text-stone-950 transition-colors hover:bg-marigold-300"
                  >
                    <FiExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-stone-700 px-5 py-2 font-medium text-stone-50 transition-colors hover:bg-stone-600"
                  >
                    <FaGithub className="h-5 w-5" />
                    GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {features.length > 0 && (
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-stone-400">Key features</p>
                  <ul className="space-y-2">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-sm text-stone-200">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-stone-400">Built with</p>
                <ul className="flex flex-wrap gap-1.5">
                  {stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-stone-600 bg-stone-800 px-2.5 py-1 font-mono text-[11px] text-stone-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectDialog
