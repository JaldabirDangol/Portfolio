import { IoCloudDownloadOutline } from "react-icons/io5";
const Navbar = () => {
  return (
    <div className="w-[90%] lg:w-[80%]  items-center flex  justify-between bg-dark-navbar p-4  rounded-4xl">
       <div className="flex items-center">
          <p className="text-green-100 cursor-pointer"><code>&lt;JaldabirCodes/&gt;</code></p>
       </div>
         
         <div className="hidden md:flex">
             <ul className="flex text-gray-200 gap-6 pl-4 cursor-pointer ">
                <li>About</li>
                <li>Skills</li>
                <li>Projects</li>
                <li>Contact</li>
             </ul>
         </div>

         <button className="cursor-pointer bg-gray-700 py-2 px-4 rounded-2xl" >
                 <p className="text-gray-200 flex gap-2 items-center"> <IoCloudDownloadOutline /> Resume </p>
         </button>
    </div>
  )
}

export default Navbar