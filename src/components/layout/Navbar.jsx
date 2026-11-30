
import { Menu } from 'lucide-react'
import imgld from './img/lg.png'

const Navbar = () => {
    return (
        <>
            <header>
                <nav>
                    <div className='right'>
                        <img src={imgld} alt="" />
                        <span className='Online'></span>
                        <span>SYSTEM ONLINE</span>

                    </div>
                    <div className='left'>
                        <a href="#home">Home </a>
                        <a href="#about">About</a>
                        <a href="#services">Services </a>
                        <a href="#portfolio">Portfolio </a>
                        <a href="#contact">Contact </a>
                        <h1><Menu /></h1>
                    </div>
                    <div className='left-2'>
                        <span>START A PROJECT</span>
                    </div>

                </nav>
            </header>
        </>
    )
}

export default Navbar