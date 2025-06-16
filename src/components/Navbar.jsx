
const Navbar = () => {
  return (
    <div className="w-[90%] lg:w-[80%]  items-center flex  justify-between bg-dark-navbar p-6  rounded-4xl">
       <div className="flex items-center">
          <p className="text-green-100"><code>&lt;JaldabirCodes/&gt;</code></p>
       </div>
         
         <div className="hidden md:flex">
             <ul className="flex text-gray-200 gap-6 pl-4">
                <li>About</li>
                <li>Skills</li>
                <li>Projects</li>
                <li>Education</li>
                <li>Contact</li>
             </ul>
         </div>

         <div >
                 <p className="text-gray-200"> ic Resume </p>
         </div>
    </div>
  )
}

export default Navbar