import { Link } from "react-scroll";
import { IoCloudDownloadOutline } from "react-icons/io5";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"; 
import { motion, type Variants } from "motion/react";
import { Button } from "@/components/ui/button";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const textVariants: Variants = {
    hidden: { opacity: 0, y: -20 }, 
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const logoVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const links = [
    { link: "About Me", section: "About" },
    { link: "Experience", section: "Experience" },
    { link: "Skills", section: "Skills" },
    { link: "Projects", section: "Projects" },
    { link: "Contact Me", section: "Contact" },
  ];

  return (
   
    <div className="w-[95%] md:w-[80%] fixed top-4 left-1/2 transform -translate-x-1/2 flex items-center justify-between 
                    bg-stone-950/90 backdrop-blur-sm border border-stone-800 p-3 md:p-4 rounded-full shadow-2xl z-50">
      <div className="flex items-center">
        <motion.p
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          className="text-marigold-400 sm:text-lg md:text-xl font-bold cursor-pointer hover:text-marigold-300 transition-colors duration-200"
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
        <ul className="flex text-stone-200 gap-4 lg:gap-8 pl-2">
          {links.map((link, index) => (
            <li
              key={index}
              className="group cursor-pointer rounded-full px-4 py-2 transition-all duration-300 ease-in-out hover:bg-stone-700"
            >
              <Link
                smooth={true}
                spy={true}
                duration={500}
                offset={-100}
                to={link.section}
                className="text-stone-300 font-medium group-hover:text-stone-50 transition-colors duration-300"
                activeClass="text-marigold-400 border-b-2 border-marigold-400 pb-1" 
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
          className="cursor-pointer bg-marigold-400 hover:bg-marigold-300 active:bg-marigold-500 
                     py-2 px-5 rounded-full text-stone-950 font-medium 
                     flex gap-2 items-center transition-all duration-200 shadow-md"
        >
          <IoCloudDownloadOutline className="text-xl" /> Resume
        </button>

        <Popover>
          <PopoverTrigger asChild>
            <Button className="block lg:hidden bg-stone-700 hover:bg-stone-600 active:bg-stone-500 
                               text-stone-50 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 
                               focus:ring-offset-stone-950 focus:ring-marigold-400 transition-colors duration-200">
              <RxHamburgerMenu className="text-2xl" />
            </Button>
          </PopoverTrigger>

       
          <PopoverContent className="w-50 mt-4 mr-4 bg-stone-800 border border-stone-700 shadow-lg rounded-lg">
            <ul className="flex flex-col text-stone-200 gap-3 p-2"> 
              {links.map((link, index) => (
                <li
                  key={index}
                  className="group cursor-pointer rounded-lg px-3 py-2 transition-all duration-300 ease-in-out hover:bg-stone-700"
                >
                  <Link
                    smooth={true}
                    spy={true}
                    duration={500}
                    offset={-100}
                    to={link.section}
                    className="text-stone-300 group-hover:text-stone-50 transition-colors duration-300"
                    activeClass="text-marigold-400 font-bold" 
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