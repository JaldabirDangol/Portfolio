import { motion } from "framer-motion";

const SingleSkill = ({ skill }) => {
  const Icon = skill.icon;
  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-zinc-700 transition duration-200">
     {skill.icon}
      <motion.p variants={textVariants}  initial="hidden"
        whileInView="visible"
        viewport={{ once: true }} className="text-sm font-semibold uppercase text-gray-100">{skill.name}</motion.p>
    </div>
  );
};

export default SingleSkill;
