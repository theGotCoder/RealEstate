import React from 'react'
import NavBar from './NavBar'
import { motion } from "motion/react"

const Hero = () => {
  return (
    <div className='min-h-screen mb-4 flex items-center w-full overflow-hidden bg-cover bg-center' id='Home' style={{
      backgroundImage: "url('/header_img.png')"
    }}>
      <NavBar />
      <motion.div 
      initial={{opacity:0 , y:100}}
      transition={{duration:1.5}}
      whileInView={{opacity:1 , y:0}}
      viewport={{once:true}}
      className='container mx-auto flex flex-col items-center justify-center text-center mt-4 px-5 md:px-20 lg:px-32'>
        <h1 className='text-white font-medium text-3xl max-w-2xl sm:text-5xl md:text-7xl pt-5'>Explore Homes That fit your Dreams </h1>
        <div className='space-x-5 mt-5'>
          <a href="#Project">
            <button className='border border-white px-7 py-2 cursor-pointer rounded text-white'>Projects</button>
          </a>
          <a href="#Contact"> <button className='bg-blue-500 px-7 py-2 rounded cursor-pointer text-white'>Contact Us</button>
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default Hero