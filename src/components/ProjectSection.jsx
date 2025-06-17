import ProjectCard from "./ProjectCard";
import fb1 from "../assets/fb1.jpg";
import fb2 from "../assets/fb2.jpg";
import fb3 from "../assets/fb3.jpg";
import { motion } from "framer-motion";

const ProjectSection = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const projects = [
    {
      title: "📱 Facebook-clone",
      description:
        "A full-stack social media app inspired by Facebook, built with MongoDB, Express.js, React, and Node.js.",
      features: [
        "User auth (JWT), real-time chat & notifications (Socket.IO)",
        "Post, like, comment, share, and save functionality",
        "Friend system with suggestions & mutual friends",
        "Profile update, password change, and account deletion",
        "Fully responsive, clean UI with Tailwind CSS",
      ],
      imageSrc: [fb1, fb2, fb3],
      githubUrl: "https://github.com/JaldabirDangol/Facebook-clone",
      liveUrl: "https://facebook-clone-iky3.onrender.com/",
    },
    {
      title: "🛒 E-commerce Platform",
      description:
        "A responsive e-commerce web application with user authentication, product listings, shopping cart, and checkout functionality.",
      features: [
        "User authentication and authorization (JWT)",
        "Product search, filtering, and sorting",
        "Secure payment gateway integration (Stripe)",
        "Order history and tracking for users",
        "Admin panel for product and user management",
      ],
      imageSrc: [fb1, fb2, fb3],
      githubUrl: "https://github.com/your-github/ecommerce-platform",
      liveUrl: "https://ecommerce.your-app.com",
    },
    {
      title: "📝 Task Management App",
      description:
        "A robust task management application designed to help users organize their daily tasks and projects efficiently.",
      features: [
        "Create, read, update, and delete tasks",
        "Categorize tasks by project or tags",
        "Set deadlines and reminders",
        "User-friendly interface with drag-and-drop functionality",
        "Responsive design for all devices",
      ],
      imageSrc: [fb1, fb2, fb3],
      githubUrl: "https://github.com/your-github/task-management-app",
      liveUrl: "https://task-manager.your-app.com",
    },
  ];

  return (

    <div className="py-12 px-4 text-white max-w-7xl mx-auto flex flex-col bg-gray-900 rounded-2xl shadow-lg mt-8">
      <hr className="h-[2px] bg-gray-700 w-full mb-8" /> 
      
      <motion.h1
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent text-center mb-4"
      >
        Recent Work
      </motion.h1>

      <motion.p
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-gray-300 text-lg text-center mb-10" 
      >
        A collection of projects I have worked on.
      </motion.p>

        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            features={project.features}
            imageSrc={project.imageSrc}
            index={index}
            githubUrl={project.githubUrl}
            liveUrl={project.liveUrl}
          />
        ))}
    </div>
  );
};

export default ProjectSection;