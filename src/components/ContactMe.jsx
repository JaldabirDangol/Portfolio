import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaGithub, FaXTwitter } from "react-icons/fa6";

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

  return (
    <div className="max-w-7xl w-full p-4 mx-auto  mt-4 rounded-2xl py-6">
      <h1 className="text-gray-200 text-6xl text-center">Contact Me</h1>

      <div className="w-full flex flex-col md:flex-row mt-4 gap-4">
        <div className="md:w-1/2 w-full p-4 rounded-2xl bg-dark-550 ">
          <p className="pl-5 text-cyan-300">{success}</p>
          <form
            ref={form}
            onSubmit={formSubmitHandler}
            className="w-full mx-auto p-4  rounded shadow"
          >
            <label className="block text-gray-200 pl-2 pt-2" htmlFor="name">
              Name:
            </label>
            <input
              className="w-full bg-gray-700 text-white p-2 rounded mb-2"
              type="text"
              name="name"
              onChange={inputHandler}
              value={formInfo.name}
              required
            />

            <label
              className="block text-gray-200 pl-2 pt-2"
              htmlFor="from_email"
            >
              Email:
            </label>
            <input
              onChange={inputHandler}
              className="w-full bg-gray-700 text-white p-2 rounded mb-2"
              type="email"
              name="from_email"
              value={formInfo.from_email}
              required
            />

            <label className="block text-gray-200 pl-2 pt-2" htmlFor="message">
              Message:
            </label>
            <textarea
              className="w-full bg-gray-700 text-white p-2 rounded mb-4"
              name="message"
              required
              rows="6"
              onChange={inputHandler}
              value={formInfo.message}
            ></textarea>

            <button
              className="bg-cyan-600 hover:bg-blue-700 text-white px-6 py-2 
            rounded-md"
              type="submit"
            >
              Send
            </button>
          </form>
        </div>

        <div className="md:w-1/2 w-full mt-4 md:mt-0 bg-dark-550 text-white p-4 rounded-2xl flex flex-col">
          <h1 className="text-3xl py-4 px-2">Connect With Me</h1>
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-deep-magenta mt-4 rounded-2xl flex gap-4 items-center p-4 border border-gray-100 cursor-pointer"
              onClick={() => window.open(item.socialLink, "_blank")}
            >
              <div>{item.icon}</div>
              <div className="w-full">
                <p>{item.title}</p>
                <p className="truncate w-[80%]">{item.socialLink}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
