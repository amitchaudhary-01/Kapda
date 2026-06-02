import React from 'react'
import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
const Hording = ({Hordingfirst, Hordingsecond, Hordingthird}) => {
  return (
    <div>
      <Carousel data-bs-theme="light ">
      <Carousel.Item>
        <img
          className="mt-2 p-4 w-100 h-90"
          src="bannerwomen1.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h5>{Hordingfirst.name}</h5>
         
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="mt-2 p-4 w-100 h-90"
          src="bannermens.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h5>{Hordingsecond.name}</h5>
          
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="mt-2 p-4 w-100 h=80"
          src="bannerkids.avif"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h5>{Hordingthird.name}</h5>
      
        </Carousel.Caption>
      </Carousel.Item>
      
    </Carousel>

    </div>
  )
}

export default Hording
