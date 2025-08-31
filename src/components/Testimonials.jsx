import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from "motion/react"

const Testimonials = () => {
  return (
    <motion.div
    initial={{opacity:0 , x:200}}
      transition={{duration:1}}
      whileInView={{opacity:1 , x:0}}
      viewport={{once:true}}
    className='container mx-auto w-full overflow-hidden p-14 md:px-20 lg:px-32' id='Testimonials'>
      <div className='flex flex-col  justify-center items-center mb-5'>
        <h1 className='text-2xl font-bold mb-2 md:text-4xl'>Customer <span className='underline underline-offset-4 decoration-2 font-normal'>Testimonials</span></h1>
        <p className=' text-center max-w-80 text-gray-500 mb-3'>Real Stories From Those Who Found Home With Us</p>
      </div>

      <div className='flex flex-wrap justify-center gap-2'>
          {
            testimonialsData.map((items , index) => {
              return <div key={index} className='max-w-[320px] rounded text-center px-8 py-12 border shadow-lg'>
                  <img src={items.image} alt={items.alt} className='w-20 h-20 rounded-full mx-auto mb-4' />
                  <h2 className='font-semibold'>{items.name}</h2>
                  <p className='text-slate-400 mb-3'>{items.title}</p>
                  <div className='flex justify-center gap-2 mb-3 text-red-400'>
                    {
                      Array.from({length : items.rating} , (ratings , index) => (
                        <img src={assets.star_icon} alt="ratings" key={index} />
                      ))
                    }
                  </div>
                  <p>{items.text}</p>
              </div>
            })
          }
      </div>
    </motion.div>
  )
}

export default Testimonials