import vectorImg  from "../assets/Illustration-Art-PNG-Photo-Image.png"
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { Link } from "react-scroll";
import {motion} from "motion/react"

const HeroSection = () => {

  const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    }

    const buttonVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
        hover: { scale: 1.05 },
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
    {link:"https://github.com/JaldabirDangol", icon: <FaGithub />},
    {link:"https://www.linkedin.com/in/jaldabirdangol/", icon: <FaLinkedin />},
    {link:"https://x.com/nepaltopup106", icon: <FaXTwitter />}
  ]
  return (
    <div className=' bg-dark rounded-3xl max-w-7xl w-full mx-auto py-6 px-2 md:px-16 flex flex-col md:flex-row mt-[80px]  h-full '>
        <div className='flex flex-col gap-4 md:pt-16'>
            <motion.h2 variants={textVariants} initial="hidden" animate="visible" className='text-gray-300 text-5xl'>
                    Hi, I'm Babu Jaldabir Dangol
                </motion.h2>
               <motion.h3 variants={textVariants} initial="hidden" animate="visible"  className="text-3xl bg-gradient-to-r from-purple-500 via-blue-500 to-black text-transparent bg-clip-text">
             FullStack Mern Developer
               </motion.h3>
  <div className="w-full block md:hidden max-w-[300px] md:max-w-[500px] h-auto ">
 <motion.img
  variants={imageVariants}
  initial="hidden"
  animate="visible"
  src={vectorImg}
  alt="Profile Picture"
  className="w-full h-auto object-contain"
/>
</div>
<motion.p className="text-gray-300 " variants={textVariants} initial="hidden" animate="visible" >
  MERN stack developer focused on clean UI, 
  performance,  and <br /> real-world  functionality.
  Currently working on TypeScript <br />and large-scale   e-commerce projects.
  I enjoy translating <br /> complex problems   into efficient code and building applications <br /> that scale. 
  Always exploring new tools and best practices to <br /> improve developer experience and product quality.
</motion.p>
         
         <div className="md:pt-10 flex  gap-6  ">
     <motion.button variants={buttonVariants} initial="hidden" animate="visible" className="px-6 py-2 text-white text-lg rounded-full cursor-pointer backdrop-blur-md bg-gradient-to-r from-teal-400 via-purple-500 to-indigo-600/80 bg-opacity-20 border border-white/20 shadow-lg">
    <Link  smooth={true} spy={true}duration={500} offset={-100} to={'Contact'} > Contact </Link>
</motion.button>

  <motion.button variants={buttonVariants} initial="hidden" animate="visible"  className="px-6 py-2 text-white cursor-pointer text-lg rounded-full backdrop-blur-md bg-gradient-to-r from-teal-400 via-purple-500 to-indigo-600/80 bg-opacity-20 border border-white/20 shadow-lg">
 <Link  smooth={true} spy={true}duration={500} offset={-100} to={'Projects'} > Projects </Link>
</motion.button>

         </div>

   <div className="flex gap-6 pt-8">
      {
        connectLinks.map((item,index)=>{
          return(
             <a key={index}  href={item.link}  target="_blank" rel="noopener noreferrer"  className="text-white hover:text-blue-400 text-2xl transition duration-200"> {item.icon}   </a>
          )
        })
      }
    
    </div>

        </div>

    <div className="w-full hidden md:block max-w-[300px] md:max-w-[500px] h-auto ">
  <img
    className="w-full h-auto object-contain"
    src={vectorImg}
    alt="Profile Picture"
  />
</div>
    </div>
  )
}

export default HeroSection