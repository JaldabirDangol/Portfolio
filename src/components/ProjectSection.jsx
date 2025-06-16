import React from 'react'
import ProjectCard from './ProjectCard';

const ProjectSection = () => {
 const projects = [
    {
      title: '📱 Facebook-clone',
      description: 'A full-stack social media app inspired by Facebook, built with MongoDB, Express.js, React, and Node.js.',
      features: [
        'User auth (JWT), real-time chat & notifications (Socket.IO)',
        'Post, like, comment, share, and save functionality',
        'Friend system with suggestions & mutual friends',
        'Profile update, password change, and account deletion',
        'Fully responsive, clean UI with Tailwind CSS',
      ],
      imageUrl: 'https://picsum.photos/id/101/800/400', // Example image URL
      githubUrl: 'https://github.com/your-github/facebook-clone', // Example GitHub URL
      liveUrl: 'https://facebook-clone.your-app.com', // Example Live URL
    },
    {
      title: '🛒 E-commerce Platform',
      description: 'A responsive e-commerce web application with user authentication, product listings, shopping cart, and checkout functionality.',
      features: [
        'User authentication and authorization (JWT)',
        'Product search, filtering, and sorting',
        'Secure payment gateway integration (Stripe)',
        'Order history and tracking for users',
        'Admin panel for product and user management',
      ],
      imageUrl: 'https://picsum.photos/id/102/800/400', 
      githubUrl: 'https://github.com/your-github/ecommerce-platform', 
      liveUrl: 'https://ecommerce.your-app.com', 
    },
   
    {
        title: '📝 Task Management App',
        description: 'A robust task management application designed to help users organize their daily tasks and projects efficiently.',
        features: [
          'Create, read, update, and delete tasks',
          'Categorize tasks by project or tags',
          'Set deadlines and reminders',
          'User-friendly interface with drag-and-drop functionality',
          'Responsive design for all devices',
        ],
        imageUrl: 'https://picsum.photos/id/103/800/400', 
        githubUrl: 'https://github.com/your-github/task-management-app', 
        liveUrl: 'https://task-manager.your-app.com', 
      },
  ];


  return (
    <div className='py-6 text-white max-w-7xl mx-auto flex flex-col'> 
    <hr className='h-[1px] bg-white w-full' />
      <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
  Recent Work
      </h1>

        <p> A collection of projects i have worked on </p>


  {projects.map((project, index) => (
      <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          features={project.features}
          imageUrl={project.imageUrl}
          index={index} 
          githubUrl={project.githubUrl} 
          liveUrl={project.liveUrl} 
        />
      ))}

    
   </div>
  )
}

export default ProjectSection