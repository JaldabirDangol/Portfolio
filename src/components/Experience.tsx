import { motion, type Variants } from "motion/react"
import { FaBriefcase, FaGraduationCap } from "react-icons/fa6"
import { experience } from "@/data/experience"

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const Experience = () => {
  return (
    <section className="w-full max-w-7xl mx-auto py-12 px-4 md:px-10 bg-gray-900 rounded-2xl shadow-lg mt-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-white text-5xl md:text-6xl font-bold text-center mb-4"
      >
        Experience
      </motion.h2>
      <p className="text-gray-300 text-lg md:text-xl text-center mb-12">
        Where I've worked and studied
      </p>

      <ol className="relative border-l-2 border-gray-700 ml-4 md:ml-8 space-y-10">
        {experience.map((item) => {
          const Icon = item.type === "work" ? FaBriefcase : FaGraduationCap
          const current = item.end === "Present"
          return (
            <motion.li
              key={`${item.organization}-${item.role}`}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="ml-8 md:ml-10"
            >
              <span
                className={`absolute -left-[18px] flex items-center justify-center w-9 h-9 rounded-full border-2 ${
                  current
                    ? "bg-cyan-600 border-cyan-400 text-white"
                    : "bg-gray-800 border-gray-600 text-gray-300"
                }`}
              >
                <Icon className="text-sm" />
              </span>

              <div className="p-6 rounded-2xl bg-gray-800 border border-gray-700 shadow-md">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <h3 className="text-xl md:text-2xl font-bold text-blue-300">{item.role}</h3>
                  <time
                    className={`text-sm font-medium px-3 py-1 rounded-full w-fit ${
                      current ? "bg-cyan-600/20 text-cyan-300" : "bg-gray-700 text-gray-300"
                    }`}
                  >
                    {item.start} – {item.end}
                  </time>
                </div>
                <p className="text-gray-200 font-medium mt-1">
                  {item.organization}
                  {item.location && <span className="text-gray-400 font-normal"> · {item.location}</span>}
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-300 mt-4">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}

export default Experience
