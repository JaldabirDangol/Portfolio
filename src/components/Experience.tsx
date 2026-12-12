import { motion, type Variants } from "motion/react"
import { FaBriefcase, FaGraduationCap } from "react-icons/fa6"
import { experience } from "@/data/experience"
import type { ExperienceItem, YearMonth } from "@/data/types"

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

const formatSpan = (months: number) => {
  const years = Math.floor(months / 12)
  const rest = months % 12
  return (
    [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`]
      .filter(Boolean)
      .join(" ") || "1 mo"
  )
}

/** Months from start to end, both included, never past today. */
const monthsBetween = (start: number, end: number) => Math.min(end, nowIndex) - start + 1

const formatRange = (start: number, end: number, ongoing: boolean) =>
  `${formatMonth(start)} – ${ongoing ? "Present" : formatMonth(end)}`

interface Organization {
  name: string
  location?: string
  kind: ExperienceItem["lane"]
  roles: ExperienceItem[]
}

/** Consecutive roles at the same place become one card, newest role first. */
const organizations = experience.reduce<Organization[]>((orgs, item) => {
  const last = orgs.at(-1)
  if (last && last.name === item.organization) last.roles.push(item)
  else orgs.push({ name: item.organization, location: item.location, kind: item.lane, roles: [item] })
  return orgs
}, [])

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const OrganizationCard = ({ org }: { org: Organization }) => {
  const start = Math.min(...org.roles.map(startOf))
  const end = Math.max(...org.roles.map(endOf))
  const ongoing = org.roles.some((role) => !role.to)
  const finishesLater = org.roles.some((role) => role.expected && endOf(role) > nowIndex)
  const Icon = org.kind === "work" ? FaBriefcase : FaGraduationCap

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid gap-6 rounded-2xl border border-stone-700 bg-stone-800 p-6 md:grid-cols-[15rem_1fr] md:gap-10 md:p-8"
    >
      <header className="flex gap-4 md:flex-col md:gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-marigold-400">
          <Icon className="text-lg" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-bold text-stone-50">{org.name}</h3>
          {org.location && <p className="text-stone-400">{org.location}</p>}
          <p className="mt-2 font-mono text-xs leading-5 text-stone-400">
            {finishesLater ? (
              <>
                {formatMonth(start)} – {formatMonth(end)}
                <span className="block text-stone-500">Graduating {formatMonth(end)}</span>
              </>
            ) : (
              <>
                {formatRange(start, end, ongoing)}
                <span className="block text-stone-500">{formatSpan(monthsBetween(start, end))}</span>
              </>
            )}
          </p>
        </div>
      </header>

      <ol className="relative">
        {org.roles.map((role, i) => {
          const current = !role.to || endOf(role) > nowIndex
          const isLast = i === org.roles.length - 1
          return (
            <li key={role.role} className={`relative pl-8 ${isLast ? "" : "pb-8"}`}>
              {!isLast && (
                <span className="absolute left-[5px] top-4 bottom-0 w-0.5 bg-stone-600" aria-hidden="true" />
              )}
              <span
                className={`absolute left-0 top-[0.4rem] size-3 rounded-full border-2 ${
                  current ? "border-marigold-400 bg-marigold-400" : "border-stone-400 bg-stone-800"
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h4 className="text-lg font-semibold text-stone-50">{role.role}</h4>
                {current && (
                  <span className="rounded-full bg-marigold-400/15 px-2.5 py-0.5 text-xs font-medium text-marigold-300">
                    {role.lane === "study" ? "In progress" : "Current"}
                  </span>
                )}
              </div>
              {org.roles.length > 1 && (
                <p className="mt-1 font-mono text-xs text-stone-400">
                  {formatRange(startOf(role), endOf(role), !role.to)} ·{" "}
                  {formatSpan(monthsBetween(startOf(role), endOf(role)))}
                </p>
              )}
              <ul className="mt-3 space-y-1.5 text-stone-300">
                {role.points.map((point) => (
                  <li key={point} className="relative pl-4">
                    <span className="absolute left-0 top-[0.65em] size-1 rounded-full bg-stone-500" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </motion.article>
  )
}

const Experience = () => (
  <div className="w-full max-w-7xl mx-auto py-12 px-4 bg-stone-900 rounded-2xl shadow-lg mt-8">
    <h1 className="text-stone-50 text-5xl md:text-6xl font-bold text-center mb-4">Experience</h1>
    <p className="text-stone-300 text-lg md:text-xl text-center mt-2 mb-10">Where I've worked and studied</p>
    <div className="flex flex-col gap-6">
      {organizations.map((org) => (
        <OrganizationCard key={org.name} org={org} />
      ))}
    </div>
  </div>
)

export default Experience
