import { useState } from "react";
import { IoChevronForwardCircle, IoChevronBackCircle } from "react-icons/io5";
import { motion } from "framer-motion"; 
const ProjectCard = ({
  title,
  description,
  features,
  imageSrc,
  index,
  githubUrl,
  liveUrl,
}) => {
  const isImageOnRight = index % 2 === 0; 
  
  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 30,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: isImageOnRight ? -20 : 20 }, 
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const [i, setI] = useState(0);

  const nextImage = () => {
    setI((prev) => (prev + 1) % imageSrc.length);
  };

  const prevImage = () => {
    setI((prev) => (prev - 1 + imageSrc.length) % imageSrc.length);
  };

  return (
    <div
      className={`flex flex-col md:flex-row w-full gap-8 my-8 items-center ${ 
        isImageOnRight ? "" : "md:flex-row-reverse"
      }`}
    >
      <div
        className="flex flex-col p-6 bg-gray-800 rounded-2xl flex-1 shadow-md border border-gray-700" 
      >
        <motion.h2
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl text-blue-300 font-bold py-2 mb-2" 
        >
          {title}
        </motion.h2>
        <div className="mt-1">
          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-200 mb-4" 
          >
            {description}
            {features && features.length > 0 && (
              <>
                <br />
                <p className="mt-4 font-semibold text-gray-100">Key Features:</p> 
                <ul className="list-disc list-inside space-y-1 text-gray-300"> 
                  {features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </>
            )}
          </motion.p>
          <div className="flex flex-wrap gap-4 mt-6"> 
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2 text-base font-medium text-white bg-gray-700 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 transition-colors duration-200 shadow-sm"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.83 9.504.475.083.677-.217.677-.484 0-.233-.007-.866-.012-1.72C6.936 18.05 6.3 16.593 6.3 16.593c-.487-1.244-1.185-1.574-1.185-1.574-.972-.66.074-.647.074-.647 1.077.076 1.649 1.107 1.649 1.107.955 1.644 2.506 1.166 3.123.89.096-.696.374-1.166.676-1.43c-2.383-.257-4.87-1.192-4.87-5.304 0-1.166.41-2.11 1.09-2.85-.104-.254-.475-1.352.104-2.812 0 0 .89-.286 2.912 1.096A10.256 10.256 0 0112 4.974c.954.004 1.907.135 2.793.407 2.022-1.382 2.91-1.096 2.91-1.096.58 1.46.21 2.558.105 2.812.68.74 1.089 1.684 1.089 2.85 0 4.12-2.492 5.045-4.88 5.297.388.337.736.963.736 1.947 0 1.41-.012 2.544-.012 2.896 0 .267.202.57.682.482C21.13 20.198 24 16.442 24 12.017 24 6.484 19.522 2 14 2h-2z"
                    clipRule="evenodd"
                  />
                </svg>
                GitHub
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2 text-base font-medium text-white bg-cyan-600 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-colors duration-200 shadow-sm"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.586 4.586a2 2 0 112.828 2.828l-3.354 3.354a2 2 0 01-2.828-2.828L10 6l.293.293.707-.707L10 4.586zM4.586 12.586a2 2 0 112.828-2.828l3.354 3.354a2 2 0 01-2.828 2.828L10 14l-.293-.293-.707.707L10 15.414z"
                    clipRule="evenodd"
                  ></path>
                  <path
                    fillRule="evenodd"
                    d="M10 2a8 8 0 100 16 8 8 0 000-16zM2 10a8 8 0 1116 0 8 8 0 01-16 0z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      <div
        className="h-auto max-h-[400px] w-full flex-1 rounded-2xl overflow-hidden relative shadow-lg border border-gray-700" 
      >
        <button
          onClick={prevImage}
          className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-2 rounded-full text-3xl hover:bg-opacity-80 transition-opacity z-10" 
        >
          <IoChevronBackCircle />
        </button>

        <motion.img
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full h-full object-cover" 
          src={imageSrc[i]}
          alt={`Image for ${title}`}
        />

        <button
          onClick={nextImage}
          className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-2 rounded-full text-3xl hover:bg-opacity-80 transition-opacity z-10"
        >
          <IoChevronForwardCircle />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;