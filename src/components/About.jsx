import React from 'react'
import brand_img from '../assets/brand_img.png'
import { motion } from "motion/react"

const About = () => {
    return (
        <motion.div 
         initial={{opacity:0 , x:100}}
      transition={{duration:1}}
      whileInView={{opacity:1 , x:0}}
      viewport={{once:true}}
        className='w-full container mx-auto p-14 overflow-hidden md:px-20 lg:px-32 flex justify-center flex-col items-center' id='About'>
            <h1 className='text-2xl font-bold mb-2 md:text-4xl'>About <span className='underline underline-offset-4 decoration-2 font-normal'>Our Brand</span></h1>
            <p className='text-center max-w-80 text-gray-500 mb-3'>Passionate About Properties, Dedicated to Your Vision</p>

            <div className='flex flex-col items-center md:flex-row md:items-start md:gap-20 justify-center w-full mt-3'>
                <img src={brand_img} alt="" className='w-full sm:w-1/2 max-w-lg' />
                <div className='flex flex-col items-center md:items-start justify-center gap-5 w-full'>
                    <div className='grid grid-cols-2 gap-10 mt-10 md:gap-20 mb-5 text-center '>
                        <div>
                            <p className='text-3xl font-medium text-gray-800'>10+</p>
                            <p>Years of Excellence</p>
                        </div>
                        <div>
                            <p className='text-3xl font-medium text-gray-800' >12+</p>
                            <p>Years of Excellence</p>
                        </div>
                        <div>
                            <p className='text-3xl font-medium text-gray-800' >20+</p>
                            <p>Years of Excellence</p>
                        </div>
                        <div>
                            <p className='text-3xl font-medium text-gray-800' >25+</p>
                            <p>Years of Excellence</p>
                        </div>
                       
                    </div>

                     <p className='mb-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo soluta aut fugit dolorum iure dolorem rerum, vitae quidem placeat nulla labore eligendi aspernatur ut et, provident tempora sequi qui fuga!</p>
                        <button className='bg-blue-500 px-7 py-2 rounded cursor-pointer text-white' >Learn More</button>
                </div>
            </div>

        </motion.div>
    )
}

export default About