import { Link } from "react-scroll";
import { IoCloudDownloadOutline } from "react-icons/io5";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"; 
import { motion } from "framer-motion"; 
import { Button } from "../components/ui/button"; 
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const textVariants = {
    hidden: { opacity: 0, y: -20 }, 
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const links = [
    { link: "About Me", section: "About" },
    { link: "Skills", section: "Skills" },
    { link: "Projects", section: "Projects" },
    { link: "Contact Me", section: "Contact" },
  ];

  return (
   
    <div className="w-[95%] md:w-[80%] fixed top-4 left-1/2 transform -translate-x-1/2 flex items-center justify-between 
                    bg-gray-950/80 backdrop-blur-lg border border-gray-800 p-3 md:p-4 rounded-full shadow-2xl z-50">
      <div className="flex items-center">
        <motion.p
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          className="text-emerald-400 sm:text-lg md:text-xl font-bold cursor-pointer hover:text-emerald-300 transition-colors duration-200"
        >
          <code>&lt;JaldabirCodes/&gt;</code>
        </motion.p>
      </div>

      <motion.div
        variants={textVariants}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex"
      >
        <ul className="flex text-gray-200 gap-4 lg:gap-8 pl-2">
          {links.map((link, index) => (
            <li
              key={index}
              className="group cursor-pointer rounded-full px-4 py-2 transition-all duration-300 ease-in-out hover:bg-gray-700"
            >
              <Link
                smooth={true}
                spy={true}
                duration={500}
                offset={-100}
                to={link.section}
                className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300"
                activeClass="text-cyan-400 border-b-2 border-cyan-400 pb-1" 
              >
                {link.link}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        variants={textVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center gap-2"
      >
        <button
          onClick={() => {
            const link = document.createElement("a");
            link.href = "/resume.pdf"; 
            link.download = "Resume.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          className="cursor-pointer bg-cyan-600 hover:bg-cyan-700 active:bg-cyan-800 
                     py-2 px-5 rounded-full text-white font-medium 
                     flex gap-2 items-center transition-all duration-200 shadow-md"
        >
          <IoCloudDownloadOutline className="text-xl" /> Resume
        </button>

        <Popover>
          <PopoverTrigger asChild>
            <Button className="block lg:hidden bg-gray-700 hover:bg-gray-600 active:bg-gray-500 
                               text-white p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 
                               focus:ring-offset-gray-950 focus:ring-cyan-500 transition-colors duration-200">
              <RxHamburgerMenu className="text-2xl" />
            </Button>
          </PopoverTrigger>

       
          <PopoverContent className="w-50 mt-4 mr-4 bg-gray-800 border border-gray-700 shadow-lg rounded-lg">
            <ul className="flex flex-col text-gray-200 gap-3 p-2"> 
              {links.map((link, index) => (
                <li
                  key={index}
                  className="group cursor-pointer rounded-lg px-3 py-2 transition-all duration-300 ease-in-out hover:bg-gray-700"
                >
                  <Link
                    smooth={true}
                    spy={true}
                    duration={500}
                    offset={-100}
                    to={link.section}
                    className="text-gray-300 group-hover:text-white transition-colors duration-300"
                    activeClass="text-cyan-400 font-bold" 
                  >
                    {link.link}
                  </Link>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </motion.div>
    </div>
  );
};

export default Navbar;