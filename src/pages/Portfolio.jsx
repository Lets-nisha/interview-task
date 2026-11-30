import React from 'react'
import img1 from './img/img1.png'
import img2 from './img/img2.png'
import img3 from './img/img3.png'

import { MoveRight } from 'lucide-react'

const Portfolio = () => {

  const ProjectData = [
    {
      title: "Project title",
      img: img1,
      details: "One or two lines on the brand, the challenge and what we created. Replace with the final case study summary."
    },
    {
      title: "Project title",
      img: img2,
      details: "One or two lines on the brand, the challenge and what we created. Replace with the final case study summary."
    },
    {
      title: "Project title",
      img: img3,
      details: "One or two lines on the brand, the challenge and what we created. Replace with the final case study summary."
    }
  ]
  return (
    <div>
      <div id='portfolio' className='prj'>
        <h1 className='heading-ab'>Featured missions.</h1>

        {
          ProjectData.map((card) => {
            return (
              <div className='prj-sec'>
                <div className='img1view'>
                  <img src={card.img} alt="" />
                </div>
                <div>
                  <h1>{card.title}</h1>
                  <div>{card.details}</div>
                  <div className='prj-left-2'>
                    <span>EXPLORE MISSION </span><MoveRight />
                  </div>
                </div>
              </div>
            )
          })
        }

        {/* <div className='prj-sec'>
          <div className='img1view'>
            <img src={image1} alt="" />
          </div>
          <div>
            <h1>Project title</h1>
            <div>One or two lines on the brand, the challenge and what we created. Replace with the final case study summary.</div>
            <div className='prj-left-2'>
              <span>EXPLORE MISSION </span><MoveRight />
            </div>
          </div>
        </div> */}

      </div>
    </div>
  )
}

export default Portfolio