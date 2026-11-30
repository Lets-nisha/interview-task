import React from 'react'
import img from '../layout/img/lg.png'

const
    Footer = () => {
        return (
            <div>
                <footer className='footer'  id='contact'>
                    <div className='footer-right'>
                        <img src={img} alt="" />
                        <h1 className='heading-f1'>Human stories.</h1>
                        <h1 className='heading-f2'>Uncharted possibilities.</h1>
                    </div>

                    <div className='footer-left'>

                        <div className='footer-left1'>
                            <h1>Explore</h1>
                            <div className='footer-left2'>
                                <a href="#home">Home </a>
                                <a href="#about">About</a>
                                <a href="#services">Services </a>
                                <a href="#portfolio">Portfolio </a>
                                <a href="#contact">Contact </a>
                            </div>
                        </div>
                        <div className='footer-left1'>
                            <h1>Reach</h1>
                            <div className='footer-left2'>

                                <input type="email" name="" id="" placeholder='Enter Email' />
                                <label htmlFor=""> info@ritzmediaworld.com</label>

                                <input type="number" name="" id="" placeholder='Enter Number' />
                                <label htmlFor=""> +91-9220516777</label>

                            </div>
                        </div>
                        <div className='footer-left1'>
                            <h1>Follow Us</h1>
                            <div className='footer-left-media'>
                                <a href="https://www.instagram.com/imnishaa815">Insta </a>
                                <a href="https://www.linkedin.com/nisha-bi">Linkdin</a>
                                <a href="https://www.facebook.com/">facebook</a>
                                <a href="https://x.com">X </a>
                                <a href="https://www.youtube.com/">youtube </a>
                            </div>
                        </div>
                    </div>

                </footer>

                <div className='footer-lastt'>
                <div>© 2026 Contenaissance. All rights reserved.</div>
                    <div>
                        <div>Privacy Policy</div>
                        <div>Cookies Policy</div>
                    </div>
                     <div className='prj-left-2 last'>
                    <a href="#home"><span>Back to top ↑</span></a>
                  </div>
                </div>
            </div>
        )
    }

export default Footer