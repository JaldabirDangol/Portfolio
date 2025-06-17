import { Link } from "react-scroll";
import { IoCloudDownloadOutline } from "react-icons/io5";
const Navbar = () => {
  const links = [
    { link: "About Me", section: "About" },
    { link: "Skills", section: "Skills" },
    { link: "Projects", section: "Projects" },
    { link: "Contact Me", section: "Contact" },
  ];
  return (
  <div className="w-[90%] md:w-[80%] fixed top-4 left-1/2 transform -translate-x-1/2 flex items-center justify-between bg-dark-navbar p-3 md:p-4 rounded-4xl z-50">
      <div className="flex items-center">
        <p className="text-green-100 cursor-pointer">
          <code>&lt;JaldabirCodes/&gt;</code>
        </p>
      </div>

      <div className="hidden md:flex">
        <ul className="flex text-gray-200 gap-4 lg:gap-8 pl-2  ">
          {links.map((link, index) => (
            <li
              key={index}
              className="group cursor-pointer rounded-xl px-3 py-2 transition-all duration-300 ease-in-out hover:bg-gray-700/60 "
            >
              <Link
                smooth={true}
                spy={true}
                duration={500}
                offset={-100}
                to={link.section}
                className="text-gray-300 group-hover:text-white transition-colors duration-300"
              >
                {link.link}
              </Link>
            </li>
          ))}
        </ul>
      </div>

<button
  onClick={() => {
    const link = document.createElement("a");
    link.href = "/resume.pdf"; 
    link.download = "Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }}
  className="cursor-pointer bg-gray-700 py-2 px-4 rounded-2xl"
>
  <p className="text-gray-200 flex gap-2 items-center">
    <IoCloudDownloadOutline /> Resume
  </p>
</button>

    </div>
  );
};

export default Navbar;
