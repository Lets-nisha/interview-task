
import './App.css'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import FinalCTA from './pages/FinalCTA'
import Home from './pages/Home'
import MissionArchive from './pages/MissionArchive'
import Portfolio from './pages/Portfolio'


function App() {

  return (
    <>
     <Navbar/>
     <Home/>
     <Portfolio/>
     <MissionArchive/>
     <FinalCTA/>
     <Footer/>
     
    </>
  )
}

export default App
