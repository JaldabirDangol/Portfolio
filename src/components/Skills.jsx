import { useState } from "react"
import SingleSkill from "./SingleSkill";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiPrisma
} from "react-icons/si";

const Skills = () => {
    const [selected,setSelected] = useState("All Skills");
  const skillHeadings = [
  { name: "All Skills" },
  { name: "Programming Languages" },
  { name: "Frontend" },
  { name: "Backend" },
  { name: "Databases" },
  { name: "Tools & Platform" }
]

const allSkills = [
  { name: "JavaScript", icon: <SiJavascript className="w-14 h-14 text-yellow-300" />, category: "Programming Languages" },
  { name: "TypeScript", icon: <SiTypescript className="w-14 h-14 text-blue-500" />, category: "Programming Languages" },
  { name: "HTML", icon: <SiHtml5 className="w-14 h-14 text-orange-500" />, category: "Frontend" },
  { name: "CSS", icon: <SiCss3 className="w-14 h-14 text-blue-400" />, category: "Frontend" },

  { name: "React", icon: <SiReact className="w-14 h-14 text-sky-400" />, category: "Frontend" },
  { name: "Redux", icon: <SiRedux className="w-14 h-14 text-purple-500" />, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="w-14 h-14 text-cyan-400" />, category: "Frontend" },

  { name: "Node.js", icon: <SiNodedotjs className="w-14 h-14 text-green-600" />, category: "Backend" },
  { name: "Express.js", icon: <SiExpress className="w-14 h-14 text-gray-300" />, category: "Backend" },

  { name: "MongoDB", icon: <SiMongodb className="w-14 h-14 text-green-500" />, category: "Databases" },
  { name: "PostgreSQL", icon: <SiPostgresql className="w-14 h-14 text-blue-600" />, category: "Databases" },

  { name: "Git", icon: <SiGit className="w-14 h-14 text-orange-400" />, category: "Tools & Platform" },
  { name: "GitHub", icon: <SiGithub className="w-14 h-14 text-gray-100" />, category: "Tools & Platform" },
  { name: "Postman", icon: <SiPostman className="w-14 h-14 text-orange-500" />, category: "Tools & Platform" },
  { name: "Vercel", icon: <SiVercel className="w-14 h-14 text-white" />, category: "Tools & Platform" },
 { name: "Prisma", icon: <SiPrisma className="w-14 h-14 text-teal-500" /> ,category: "Databases" },
];

const filteredSkills = selected === "All Skills" ? allSkills  : 
allSkills.filter(skill => skill.category === selected);
  return (
    <div className='h-screen w-full max-w-7xl mx-auto py-6'>
          <h1 className='text-gray-200 text-4xl text-center' > Technical Skills</h1>
        <p className='text-gray-200 text-xl text-center'>Technologies and frameworks I work with</p>
    
  <div className="flex justify-between gap-4 flex-wrap py-6">
  {skillHeadings.map((item) => (
    <button
      key={item.name}
      onClick={() => setSelected(item.name)}
      className={`px-4 py-2 rounded-lg text-white ${
        selected === item.name
          ? "bg-gray-700 "
          : "bg-dark text-gray-800"
      }`}
    >
      {item.name}
    </button>
  ))}
</div>

<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-6">
  {filteredSkills.map(skill => (
      <SingleSkill key={skill.name} skill={skill}/>
  ))}
</div>



    </div>
  )
}

export default Skills