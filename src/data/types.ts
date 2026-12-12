import type { IconType } from "react-icons"

export interface Project {
  title: string
  tagline: string
  description: string
  features: string[]
  stack: string[]
  images?: string[]
  githubUrl?: string
  liveUrl?: string
}

/** "YYYY-MM" */
export type YearMonth = `${number}-${string}`

export interface ExperienceItem {
  role: string
  organization: string
  lane: "work" | "study"
  from: YearMonth
  /** null while it is still going on */
  to: YearMonth | null
  /** `to` is a planned end date, such as a graduation */
  expected?: boolean
  location?: string
  points: string[]
}

export const skillCategories = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "DevOps",
  "Tools & Platform",
] as const

export type SkillCategory = (typeof skillCategories)[number]

export interface Skill {
  name: string
  icon: IconType
  color: string
  category: SkillCategory
}
