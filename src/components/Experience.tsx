import { useRef, useState, type MouseEvent } from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react"
import { FaBriefcase, FaGraduationCap } from "react-icons/fa6"
import { experience } from "@/data/experience"
import type { ExperienceItem, YearMonth } from "@/data/types"

/* ---------- Dates ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const today = new Date()
const nowIndex = today.getFullYear() * 12 + today.getMonth()

const toIndex = (ym: YearMonth) => {
  const [y, m] = ym.split("-").map(Number)
  return y * 12 + (m - 1)
}
const startOf = (item: ExperienceItem) => toIndex(item.from)
const endOf = (item: ExperienceItem) => (item.to ? toIndex(item.to) : nowIndex)
const formatMonth = (index: number) => `${MONTHS[index % 12]} ${Math.floor(index / 12)}`
const yearOf = (index: number) => Math.floor(index / 12)

/** Months from start to end, both included, never past today. */
const monthsBetween = (start: number, end: number) => Math.max(1, Math.min(end, nowIndex) - start + 1)

const formatSpan = (months: number) => {
  const years = Math.floor(months / 12)
  const rest = months % 12
  return (
    [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`]
      .filter(Boolean)
      .join(" ") || "1 mo"
  )
}

const isOngoing = (item: ExperienceItem) => !item.to || endOf(item) > nowIndex

/* ---------- Grouping ---------- */

interface Organization {
  name: string
  location?: string
  kind: ExperienceItem["lane"]
  /** Newest first */
  roles: ExperienceItem[]
  start: number
  end: number
  ongoing: boolean
}

/** Consecutive roles at the same place become one organization. */
const organizations: Organization[] = experience
  .reduce<ExperienceItem[][]>((groups, item) => {
    const last = groups.at(-1)
    if (last && last[0].organization === item.organization) last.push(item)
    else groups.push([item])
    return groups
  }, [])
  .map((roles) => ({
    name: roles[0].organization,
    location: roles[0].location,
    kind: roles[0].lane,
    roles,
    start: Math.min(...roles.map(startOf)),
    end: Math.max(...roles.map(endOf)),
    ongoing: roles.some(isOngoing),
  }))

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/* ---------- Pieces ---------- */

/** Text whose characters roll vertically when they change. */
const RollingText = ({ text, className }: { text: string; className?: string }) => (
  <span className={`inline-flex overflow-hidden ${className ?? ""}`}>
    {text.split("").map((char, i) => (
      <span key={i} className="relative inline-block">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={char}
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26, delay: i * 0.04 }}
          >
            {char}
          </motion.span>
        </AnimatePresence>
      </span>
    ))}
  </span>
)

/** Work: each role's share of the time spent there, oldest first. */
const TenureBar = ({ org }: { org: Organization }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const chronological = [...org.roles].reverse()
  const total = monthsBetween(org.start, org.end)
  const span = (role: ExperienceItem) => monthsBetween(startOf(role), endOf(role))

  return (
    <div ref={ref}>
      <div
        className="flex h-2.5 gap-1"
        role="img"
        aria-label={chronological.map((r) => `${r.role}: ${formatSpan(span(r))}`).join(", ")}
      >
        {chronological.map((role, i) => {
          const current = isOngoing(role)
          return (
            <div
              key={role.role}
              className="relative h-full rounded-full bg-stone-700/60"
              style={{ flexGrow: span(role) / total, flexBasis: 0 }}
            >
              <motion.div
                className={`absolute inset-y-0 left-0 rounded-full ${current ? "bg-marigold-400" : "bg-stone-400"}`}
                initial={{ width: 0 }}
                animate={{ width: inView ? "100%" : 0 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.7, ease: EASE_OUT }}
              />
              {current && inView && (
                <motion.span
                  className="absolute -right-0.5 top-1/2 size-3 -translate-y-1/2 rounded-full bg-marigold-300"
                  initial={{ scale: 0 }}
                  animate={{
                    scale: 1,
                    boxShadow: ["0 0 0 0 rgba(242,169,59,0.6)", "0 0 0 9px rgba(242,169,59,0)"],
                  }}
                  transition={{
                    scale: { delay: 0.2 + i * 0.7 + 0.8, duration: 0.3 },
                    boxShadow: { duration: 1.8, repeat: Infinity, delay: 1.8 },
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-2.5 flex gap-1 font-mono text-[0.65rem] uppercase tracking-wider text-stone-500" aria-hidden="true">
        {chronological.map((role) => (
          <span
            key={role.role}
            className={`truncate ${isOngoing(role) ? "text-marigold-300" : ""}`}
            style={{ flexGrow: span(role) / total, flexBasis: 0 }}
          >
            {role.role.replace(/ Developer/, "")} · {formatSpan(span(role))}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Study: how far through the programme today is. */
const ProgressBar = ({ org }: { org: Organization }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const length = org.end - org.start + 1
  const percent = Math.round(Math.min(1, monthsBetween(org.start, org.end) / length) * 100)

  return (
    <div ref={ref}>
      <div
        className="relative h-2.5 overflow-hidden rounded-full bg-stone-700/60"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Degree progress"
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-stone-500 to-marigold-400"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${percent}%` : 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE_OUT }}
        />
      </div>
      <div className="mt-2.5 flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wider text-stone-500">
        <span>{formatMonth(org.start)}</span>
        <span className="text-marigold-300">{percent}% through</span>
        <span>Graduating {formatMonth(org.end)}</span>
      </div>
    </div>
  )
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
}

const roleVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.3 + i * 0.15 } }),
}

interface OrganizationCardProps {
  org: Organization
  index: number
  onActive: (index: number) => void
}

const OrganizationCard = ({ org, index, onActive }: OrganizationCardProps) => {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const Icon = org.kind === "work" ? FaBriefcase : FaGraduationCap

  // Cursor spotlight: the position lives in CSS variables, so moving the mouse never re-renders.
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`)
    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`)
  }

  return (
    <motion.div
      className="relative pl-10 md:pl-14"
      onViewportEnter={() => onActive(index)}
      onMouseEnter={() => onActive(index)}
      viewport={{ margin: "-15% 0px -55% 0px" }}
    >
      {/* Timeline node, lights up when the drawn line reaches it */}
      <motion.span
        aria-hidden="true"
        className="absolute left-[11px] md:left-[19px] top-9 size-4 -translate-x-1/2 rounded-full border-2 border-stone-600 bg-stone-900"
        initial={{ scale: 0.6 }}
        whileInView={{
          scale: 1,
          borderColor: "#f2a93b",
          backgroundColor: org.ongoing ? "#f2a93b" : "#1c1917",
          boxShadow: "0 0 0 6px rgba(242,169,59,0.14)",
        }}
        viewport={{ once: true, margin: "0px 0px -40% 0px" }}
        transition={{ duration: 0.4 }}
      />

      <motion.article
        ref={ref}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        onMouseMove={onMouseMove}
        className="group relative overflow-hidden rounded-3xl border border-stone-700/80 bg-stone-800/70 p-5 sm:p-6 md:p-8 transition-colors duration-300 hover:border-stone-600"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), rgba(242,169,59,0.09), transparent 65%)",
          }}
        />

        <header className="relative flex flex-wrap items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-stone-700 bg-stone-900 text-marigold-400">
            <Icon aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl font-bold tracking-tight text-stone-50">{org.name}</h3>
            <p className="text-stone-400">
              {org.location}
              <span className="mx-2 hidden text-stone-600 sm:inline">·</span>
              <span className="block whitespace-nowrap font-mono text-xs sm:inline">
                {formatMonth(org.start)} – {org.kind === "work" && org.ongoing ? "Present" : formatMonth(org.end)}
              </span>
            </p>
          </div>
          <span className="hidden rounded-full border border-stone-700 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-stone-400 sm:inline-flex">
            {org.kind === "work" ? formatSpan(monthsBetween(org.start, org.end)) : "Degree"}
          </span>
        </header>

        <div className="relative mt-6">
          {org.kind === "work" ? <TenureBar org={org} /> : <ProgressBar org={org} />}
        </div>

        <ol className="relative mt-8 space-y-7">
          {org.roles.map((role, i) => {
            const current = isOngoing(role)
            return (
              <motion.li
                key={role.role}
                custom={i}
                variants={roleVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h4 className="text-lg font-semibold text-stone-50">{role.role}</h4>
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-marigold-400/15 px-2.5 py-0.5 text-xs font-medium text-marigold-300">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-marigold-400 opacity-60 motion-reduce:hidden" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-marigold-400" />
                      </span>
                      {role.lane === "study" ? "In progress" : "Current"}
                    </span>
                  )}
                  {org.roles.length > 1 && (
                    <span className="font-mono text-xs text-stone-500 sm:ml-auto">
                      {formatMonth(startOf(role))} – {role.to ? formatMonth(toIndex(role.to)) : "Present"}
                    </span>
                  )}
                </div>
                <ul className="mt-3 space-y-1.5 text-stone-300">
                  {role.points.map((point) => (
                    <li key={point} className="relative pl-5">
                      <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-marigold-400/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </ol>
      </motion.article>
    </motion.div>
  )
}

/* ---------- Section ---------- */

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  const current = organizations[active]
  const yearLabel =
    current.kind === "work" && current.ongoing
      ? `${yearOf(current.start)}`
      : `${yearOf(current.start)}–${String(yearOf(current.end)).slice(2)}`

  return (
    <div className="w-full max-w-7xl mx-auto py-12 md:py-16 px-4 md:px-10 bg-stone-900 rounded-2xl shadow-lg mt-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
        {/* Sticky summary: follows the card being read */}
        <aside className="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-stone-50 text-5xl md:text-6xl font-bold text-center lg:text-left"
          >
            Experience
          </motion.h1>
          <p className="text-stone-300 text-lg md:text-xl mt-3 text-center lg:text-left">
            Where I've worked and studied
          </p>

          <div className="mt-12 hidden lg:block" aria-hidden="true">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-stone-500">
              {current.ongoing && current.kind === "work" ? "Since" : "Years"}
            </p>
            <RollingText
              text={yearLabel}
              className="mt-2 font-mono text-6xl font-semibold leading-none tracking-tighter text-stone-50"
            />
            <div className="mt-4 h-6 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.name}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-medium text-marigold-300"
                >
                  {current.name}
                </motion.p>
              </AnimatePresence>
            </div>
            <ol className="mt-8 flex gap-2">
              {organizations.map((org, i) => (
                <li
                  key={org.name}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === active ? "w-10 bg-marigold-400" : "w-4 bg-stone-700"
                  }`}
                />
              ))}
            </ol>
          </div>
        </aside>

        {/* Timeline */}
        <div ref={timelineRef} className="relative min-w-0">
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-[19px] top-9 bottom-9 w-px -translate-x-1/2 bg-stone-700"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute left-[11px] md:left-[19px] top-9 bottom-9 w-0.5 -translate-x-1/2 origin-top rounded-full bg-linear-to-b from-marigold-300 via-marigold-400 to-marigold-600 shadow-[0_0_12px_rgba(242,169,59,0.45)]"
          />
          <div className="flex flex-col gap-8">
            {organizations.map((org, i) => (
              <OrganizationCard key={org.name} org={org} index={i} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Experience
