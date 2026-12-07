import CustomCursor from './components/CustomCursor'
import IntroAnimaltion from './components/IntroAnimaltion'
import Navber from './components/Navber'
import Home from './pages/Home'
import About from './pages/About'
import {useState} from 'react'

function App() {
  const [introDone, setIntroDone] = useState(false)
  return (
    <>
    {!introDone && <IntroAnimaltion onFinish={()=>setIntroDone(true)}/> }
      {introDone && 

    <div className=' relative gradient text-white '>
      <CustomCursor/>
      {/* <ParticlesBg/> */}
    <Navber/>
    <Home/>
    <About/>
    </div>
      }
    </>
  )
}

export default App