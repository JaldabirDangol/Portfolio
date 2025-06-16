import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'

function App() {

  return (
  <div className='flex flex-col p-6  bg-black w-full h-full'>
           <div className='flex justify-center w-full fixed top-8'> 
            <Navbar/>
           </div>

           <div className='w-full'>
            <HeroSection/>
           </div>
  </div>
  )
}

export default App
