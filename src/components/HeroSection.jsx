import vectorImg from "../assets/Illustration-Art-PNG-Photo-Image.png";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Link } from "react-scroll";

const HeroSection = () => {
  const connectLinks = [
    { link: "https://github.com/JaldabirDangol", icon: <FaGithub /> },
    {
      link: "https://www.linkedin.com/in/jaldabirdangol/",
      icon: <FaLinkedin />,
    },
    { link: "https://x.com/nepaltopup106", icon: <FaXTwitter /> },
  ];
  return (
    <div className=" bg-dark rounded-3xl max-w-7xl mx-auto py-6 md:px-16 flex justify-between mt-[100px]  h-full ">
      <div className="flex flex-col gap-4 pt-16">
        <h2 className="text-gray-300 text-5xl">Hi, I'm Babu Jaldabir Dangol</h2>
        <h3 className="text-3xl bg-gradient-to-r from-purple-500 via-blue-500 to-black text-transparent bg-clip-text">
          FullStack Mern Developer
        </h3>

        <p className="text-gray-300 ">
          MERN stack developer focused on clean UI, performance, <br /> and
          real-world functionality. Currently working on TypeScript <br />
          and large-scale e-commerce projects. I enjoy translating <br />{" "}
          complex problems into efficient code and building applications <br />{" "}
          that scale. Always exploring new tools and best practices to <br />{" "}
          improve developer experience and product quality.
        </p>

        <div className="pt-10 flex  gap-6  ">
          <button className="px-6 py-2 text-white text-lg rounded-full cursor-pointer backdrop-blur-md bg-gradient-to-r from-teal-400 via-purple-500 to-indigo-600/80 bg-opacity-20 border border-white/20 shadow-lg">
            <Link
              smooth={true}
              spy={true}
              duration={500}
              offset={-100}
              to={"Contact"}
            >
              {" "}
              Contact{" "}
            </Link>
          </button>

          <button className="px-6 py-2 text-white cursor-pointer text-lg rounded-full backdrop-blur-md bg-gradient-to-r from-teal-400 via-purple-500 to-indigo-600/80 bg-opacity-20 border border-white/20 shadow-lg">
            <Link
              smooth={true}
              spy={true}
              duration={500}
              offset={-100}
              to={"Projects"}
            >
              {" "}
              Projects{" "}
            </Link>
          </button>
        </div>

        <div className="flex gap-6 pt-8">
          {connectLinks.map((item, index) => {
            return (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-400 text-2xl transition duration-200"
              >
                {" "}
                {item.icon}{" "}
              </a>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-[500px] h-auto ">
        <img
          className="w-full h-auto object-contain"
          src={vectorImg}
          alt="Profile Picture"
        />
      </div>
    </div>
  );
};

export default HeroSection;
