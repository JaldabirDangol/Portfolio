import { useState } from "react"
import { motion, type Variants } from "motion/react"
import SingleSkill from "./SingleSkill"
import { skills } from "@/data/skills"
import { skillCategories, type SkillCategory } from "@/data/types"

type Filter = "All Skills" | SkillCategory
const filters: Filter[] = ["All Skills", ...skillCategories]

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const outerDivVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

// Each button animates itself (staggered by index) so a button added later
// can never be left in the hidden state.
const buttonItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }),
}

const skillContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const skillItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
}

const Skills = () => {
  const [selected, setSelected] = useState<Filter>("All Skills")

  const filteredSkills =
    selected === "All Skills" ? skills : skills.filter((skill) => skill.category === selected)

  return (
    <motion.div
      variants={outerDivVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="w-full max-w-7xl mx-auto py-12 px-4 bg-stone-900 rounded-2xl shadow-lg mt-8"
    >
      <motion.h1
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-stone-50 text-5xl md:text-6xl font-bold text-center mb-4"
      >
        Technical Skills
      </motion.h1>

      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-stone-300 text-lg md:text-xl text-center mt-2 mb-10"
      >
        Technologies and frameworks I work with
      </motion.p>

      <div className="flex justify-center gap-4 flex-wrap py-6 px-2 md:px-0 mb-8">
        {filters.map((name, i) => (
          <motion.button
            key={name}
            custom={i}
            variants={buttonItemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onClick={() => setSelected(name)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ease-in-out ${
              selected === name
                ? "bg-marigold-400 text-stone-950 hover:bg-marigold-300 shadow-md"
                : "bg-stone-700 text-stone-100 hover:bg-stone-600 border border-stone-600"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-stone-900 focus:ring-marigold-400`}
          >
            {name}
          </motion.button>
        ))}
      </div>

      <motion.div
        key={selected}
        variants={skillContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6"
      >
        {filteredSkills.map((skill) => (
          <motion.div key={skill.name} variants={skillItemVariants}>
            <SingleSkill skill={skill} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Skills
