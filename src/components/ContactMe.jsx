import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaGithub, FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";

export const ContactMe = () => {
  const [formInfo, setformInfo] = useState({
    name: "",
    from_email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setformInfo((prev) => ({
      ...prev, 
      [name]: value,
    }));
  };

  const form = useRef();
  const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const formSubmitHandler = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(serviceID, templateID, form.current, {
        publicKey: publicKey,
      })
      .then(
        () => {
          console.log("SUCCESS!");
          setformInfo({
            name: "",
            from_email: "",
            message: "",
          });

          setSuccess("Message Sent!");
        },
        (error) => {
          console.log("FAILED...", error);
        }
      );
  };

  const contactInfo = [
    {
      title: "LinkedIn",
      socialLink: "https://www.linkedin.com/in/jaldabirdangol/",
      icon: (
        <FaLinkedin className="text-blue-500 text-4xl hover:scale-110 transition-transform" />
      ),
    },
    {
      title: "GitHub",
      socialLink: "https://github.com/JaldabirDangol",
      icon: (
        <FaGithub className="text-white text-4xl hover:scale-110 transition-transform" />
      ),
    },
    {
      title: "Twitter",
      socialLink: "https://x.com/jaldabirdangol",
      icon: (
        <FaXTwitter className="text-blue-400 text-4xl hover:scale-110 transition-transform" />
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div
      className="max-w-7xl w-full p-4 mx-auto mt-4 rounded-2xl py-6 bg-gray-900 border border-gray-800 shadow-lg"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h1
        className="text-white text-6xl text-center font-bold mb-8"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h1>

      <div className="w-full flex flex-col md:flex-row mt-4 gap-4">
        <motion.div
          className="md:w-1/2 w-full p-6 rounded-2xl bg-gray-800 border border-gray-700 shadow-md"
          variants={itemVariants}
        >
          <motion.p
            className="pl-5 text-cyan-400 font-medium pb-2"
            variants={itemVariants}
          >
            {success}
          </motion.p>
          <form
            ref={form}
            onSubmit={formSubmitHandler}
            className="w-full mx-auto p-4 rounded"
          >
            <motion.label
              className="block text-gray-100 pl-2 pt-2 text-sm font-medium"
              htmlFor="name"
              variants={itemVariants}
            >
              Name:
            </motion.label>
            <motion.input
              className="w-full bg-gray-700 text-white p-3 rounded-lg mb-2 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              type="text"
              name="name"
              onChange={inputHandler}
              value={formInfo.name}
              required
              variants={itemVariants}
            />

            <motion.label
              className="block text-gray-100 pl-2 pt-2 text-sm font-medium"
              htmlFor="from_email"
              variants={itemVariants}
            >
              Email:
            </motion.label>
            <motion.input
              onChange={inputHandler}
              className="w-full bg-gray-700 text-white p-3 rounded-lg mb-2 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              type="email"
              name="from_email"
              value={formInfo.from_email}
              required
              variants={itemVariants}
            />

            <motion.label
              className="block text-gray-100 pl-2 pt-2 text-sm font-medium"
              htmlFor="message"
              variants={itemVariants}
            >
              Message:
            </motion.label>
            <motion.textarea
              className="w-full bg-gray-700 text-white p-3 rounded-lg mb-4 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              name="message"
              required
              rows="6"
              onChange={inputHandler}
              value={formInfo.message}
              variants={itemVariants}
            ></motion.textarea>

            <motion.button
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-all duration-300 ease-in-out"
              type="submit"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          className="md:w-1/2 w-full mt-4 md:mt-0 bg-gray-800 text-white p-6 rounded-2xl flex flex-col border border-gray-700 shadow-md"
          variants={itemVariants}
        >
          <motion.h1
            className="text-3xl py-4 px-2 text-white font-semibold mb-4"
            variants={itemVariants}
          >
            Connect With Me
          </motion.h1>
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 mt-4 rounded-2xl flex gap-4 items-center p-4 border border-gray-700 cursor-pointer shadow-sm"
              onClick={() => window.open(item.socialLink, "_blank")}
              variants={itemVariants}
              whileHover={{ scale: 1.02, backgroundColor: '#2b2b2b' }} 
            >
              <div>{item.icon}</div>
              <div className="w-full">
                <motion.p
                  className="text-white font-semibold text-lg"
                  variants={itemVariants}
                >
                  {item.title}
                </motion.p>
                <motion.p
                  className="truncate w-[80%] text-gray-400 text-sm"
                  variants={itemVariants}
                >
                  {item.socialLink}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};