import { motion } from "framer-motion";

const SingleSkill = ({ skill }) => {
  const textVariants = {
    hidden: { opacity: 0, y: 10 }, 
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-gray-800 border border-gray-700 shadow-sm 
                    hover:bg-gray-700 transition duration-300 ease-in-out cursor-pointer group"> 
      {skill.icon} 
      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-base font-semibold uppercase text-white text-center"
      >
        {skill.name}
      </motion.p>
    </div>
  );
};

export default SingleSkill;