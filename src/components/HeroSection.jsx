import profileVector from "../assets/profile-icon.png"
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { Link } from "react-scroll";
import { motion } from "framer-motion"; 

const HeroSection = () => {

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } }, 
    hover: { scale: 1.05, boxShadow: "0 8px 15px rgba(0, 255, 255, 0.2)" }, 
    tap: { scale: 0.95 },
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      x: 100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const connectLinks = [
    { link: "https://github.com/JaldabirDangol", icon: <FaGithub /> },
    { link: "https://www.linkedin.com/in/jaldabirdangol/", icon: <FaLinkedin /> },
    { link: "https://x.com/jaldabirdangol", icon: <FaXTwitter /> }
  ]

  return (
   
    <div className='bg-gray-900 border border-gray-800 shadow-xl rounded-3xl max-w-7xl w-full mx-auto py-12 px-4 md:px-16 flex flex-col md:flex-row items-center justify-between mt-[80px]'>

      <div className='flex  xl:max-w-2xl flex-col gap-4 md:pt-4  text-center md:text-left'>
        <motion.h2
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className='text-gray-100  text-4xl lg:text-5xl font-bold leading-tight mb-2'
        >
          Hi, I'm Babu Jaldabir Dangol
        </motion.h2>

        <motion.h3
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 text-transparent bg-clip-text mb-4"
        >
          FullStack MERN Developer
        </motion.h3>

        <div className="w-full block lg:hidden max-w-[400px] md:max-w-[500px] h-auto mx-auto mb-6">
          <motion.img
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            src={profileVector}
            alt="Profile Picture"
            className="w-full h-auto object-contain rounded-xl"
          />
        </div>

        <motion.p
          className="text-gray-300 leading-relaxed text-base md:text-lg mb-6" 
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
         MERN stack developer passionate about clean UI, high performance, and real-world functionality.
Currently working with TypeScript on large-scale e-commerce projects.
I love turning complex problems into efficient, scalable solutions.
Always exploring new tools and best practices to enhance developer experience and product quality.
Open to internship and freelance opportunities let's build something great.
        </motion.p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 md:pt-4"> 
          <motion.button
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover" 
            whileTap="tap"   
            className="px-8 py-3 text-white text-lg rounded-full cursor-pointer 
                       bg-gradient-to-r from-blue-600 to-purple-600 
                       hover:from-blue-700 hover:to-purple-700 
                       border border-blue-500 hover:border-blue-600 
                       shadow-xl transition-all duration-300 ease-in-out"
          >
            <Link smooth={true} spy={true} duration={500} offset={-100} to={'Contact'}> Contact </Link>
          </motion.button>

          <motion.button
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap="tap"    
            className="px-8 py-3 text-white text-lg rounded-full cursor-pointer 
                       bg-gradient-to-r from-cyan-600 to-teal-600 
                       hover:from-cyan-700 hover:to-teal-700 
                       border border-cyan-500 hover:border-cyan-600 
                       shadow-xl transition-all duration-300 ease-in-out"
          >
            <Link smooth={true} spy={true} duration={500} offset={-100} to={'Projects'}> Projects </Link>
          </motion.button>
        </div>

        <div className="flex justify-center md:justify-start gap-6 pt-8 "> 
          {
            connectLinks.map((item, index) => {
              return (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 text-4xl transition-colors duration-200"
                >
                  {item.icon}
                </a>
              )
            })
          }
        </div>
      </div>

   
      <div className="w-full min-w-[300px] hidden lg:block max-w-[500px] h-auto "> 
        <motion.img
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          src={profileVector}
          alt="Profile Picture"
          className="w-full h-auto object-contain rounded-xl shadow-lg md:-mt-[100px]" 
        />
      </div>
    </div>
  )
}

export default HeroSection;