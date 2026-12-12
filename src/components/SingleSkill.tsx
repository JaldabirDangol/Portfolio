import { motion } from "motion/react"
import type { Skill } from "@/data/types"

const SingleSkill = ({ skill }: { skill: Skill }) => {
  const Icon = skill.icon
  return (
    <div
      className="flex flex-col items-center gap-3 p-4 rounded-xl bg-stone-800 border border-stone-700 shadow-sm
                 hover:bg-stone-700 transition duration-300 ease-in-out cursor-pointer group"
    >
      <Icon className={`w-14 h-14 ${skill.color}`} />
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-base font-semibold uppercase text-stone-50 text-center"
      >
        {skill.name}
      </motion.p>
    </div>
  )
}

export default SingleSkill
