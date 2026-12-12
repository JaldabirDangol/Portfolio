import profileVector from "../assets/profile-icon.png"
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { Link } from "react-scroll";
import { motion, type Variants } from "motion/react";

const HeroSection = () => {

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } }, 
    hover: { scale: 1.05, boxShadow: "0 8px 15px rgba(242, 169, 59, 0.25)" }, 
    tap: { scale: 0.95 },
  };

  const imageVariants: Variants = {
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
   
    <div className='bg-stone-900 border border-stone-800 shadow-xl rounded-3xl max-w-7xl w-full mx-auto py-12 px-4 md:px-16 flex flex-col md:flex-row items-center justify-between mt-[80px]'>

      <div className='flex  xl:max-w-2xl flex-col gap-4 md:pt-4  text-center md:text-left'>
        <motion.h2
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className='text-stone-100  text-4xl lg:text-5xl font-bold leading-tight mb-2'
        >
          Hi, I'm Babu Jaldabir Dangol
        </motion.h2>

        <motion.h3
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-3xl md:text-4xl font-extrabold text-marigold-400 mb-4"
        >
          Full-Stack Developer & DevOps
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
          className="text-stone-300 leading-relaxed text-base md:text-lg mb-6" 
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          I build web apps end to end, from the database to the interface. I work at Madeby_Nexora
          on client projects in TypeScript, Next.js and Go. On my own I've built a headless CMS, a
          real-time whiteboard and an anime tracker. I also ship what I build: Docker images, CI/CD
          with GitHub Actions, and deploys to AWS and Dokploy servers. Open to freelance projects.
        </motion.p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 md:pt-4"> 
          <motion.button
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover" 
            whileTap="tap"   
            className="px-8 py-3 text-stone-950 font-medium text-lg rounded-full cursor-pointer 
                       bg-marigold-400 hover:bg-marigold-300 
                       border border-marigold-400 hover:border-marigold-300 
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
            className="px-8 py-3 text-stone-100 text-lg rounded-full cursor-pointer 
                       bg-stone-800 hover:bg-stone-700 
                       border border-stone-600 hover:border-stone-500 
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
                  className="text-stone-400 hover:text-marigold-400 text-4xl transition-colors duration-200"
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