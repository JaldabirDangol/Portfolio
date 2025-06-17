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
      socialLink: "https://x.com/nepaltopup106",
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
      className="max-w-7xl w-full p-4 mx-auto mt-4 rounded-2xl py-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h1
        className="text-gray-200 text-6xl text-center"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h1>

      <div className="w-full flex flex-col md:flex-row mt-4 gap-4">
        <motion.div
          className="md:w-1/2 w-full p-4 rounded-2xl bg-dark-550"
          variants={itemVariants}
        >
          <motion.p className="pl-5 text-cyan-300" variants={itemVariants}>
            {success}
          </motion.p>
          <form
            ref={form}
            onSubmit={formSubmitHandler}
            className="w-full mx-auto p-4 rounded shadow"
          >
            <motion.label
              className="block text-gray-200 pl-2 pt-2"
              htmlFor="name"
              variants={itemVariants}
            >
              Name:
            </motion.label>
            <motion.input
              className="w-full bg-gray-700 text-white p-2 rounded mb-2"
              type="text"
              name="name"
              onChange={inputHandler}
              value={formInfo.name}
              required
              variants={itemVariants}
            />

            <motion.label
              className="block text-gray-200 pl-2 pt-2"
              htmlFor="from_email"
              variants={itemVariants}
            >
              Email:
            </motion.label>
            <motion.input
              onChange={inputHandler}
              className="w-full bg-gray-700 text-white p-2 rounded mb-2"
              type="email"
              name="from_email"
              value={formInfo.from_email}
              required
              variants={itemVariants}
            />

            <motion.label
              className="block text-gray-200 pl-2 pt-2"
              htmlFor="message"
              variants={itemVariants}
            >
              Message:
            </motion.label>
            <motion.textarea
              className="w-full bg-gray-700 text-white p-2 rounded mb-4"
              name="message"
              required
              rows="6"
              onChange={inputHandler}
              value={formInfo.message}
              variants={itemVariants}
            ></motion.textarea>

            <motion.button
              className="bg-cyan-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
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
          className="md:w-1/2 w-full mt-4 md:mt-0 bg-dark-550 text-white p-4 rounded-2xl flex flex-col"
          variants={itemVariants}
        >
          <motion.h1
            className="text-3xl py-4 px-2"
            variants={itemVariants}
          >
            Connect With Me
          </motion.h1>
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              className="bg-deep-magenta mt-4 rounded-2xl flex gap-4 items-center p-4 border border-gray-100 cursor-pointer"
              onClick={() => window.open(item.socialLink, "_blank")}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div>{item.icon}</div>
              <div className="w-full">
                <motion.p variants={itemVariants}>{item.title}</motion.p>
                <motion.p className="truncate w-[80%]" variants={itemVariants}>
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