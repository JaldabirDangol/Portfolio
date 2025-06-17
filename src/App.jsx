import { ContactMe } from './components/ContactMe'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ProjectSection from './components/ProjectSection'
import Skills from './components/Skills'

function App() {

  return (
  <div className='flex flex-col p-6  bg-black w-full h-full'>
           <div className='flex justify-center w-full fixed top-4'> 
            <Navbar/>
           </div>

           <div className='w-full'>
          <HeroSection/>
           </div>

           <Skills/>
           <ProjectSection/>
           <ContactMe/>
  </div>
  )
}

export default App
