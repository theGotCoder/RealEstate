import React from 'react'
import { motion } from "motion/react"

const Contact = () => {
  return (
    <motion.div 
    initial={{opacity:0 , x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1 , x:0}}
      viewport={{once:true}}
    className='container text-center mx-auto overflow-hidden py-20 p-6 lg:px-32 w-full' id='Contact'>
        <div className='flex flex-col  justify-center items-center mb-5'>
        <h1 className='text-2xl font-bold mb-2 md:text-4xl'>Contact <span className='underline underline-offset-4 decoration-2 font-normal'>With us</span></h1>
        <p className=' text-center max-w-80 text-gray-500 mb-3'>Real Stories From Those Who Found Home With Us</p>
      </div>

      <form className='max-w-2xl mx-auto pt-8 text-gray-600' >
        <div className='flex  flex-wrap'>
            <div className='w-full md:w-1/2 text-left'>
                Your Name
                <input type="text" placeholder='Your Name' required className='w-full border rounded border-gray-400 px-2 py-3 mt-2' />
            </div>
            <div className='w-full md:w-1/2 text-left md:pl-2'>
                Your Email
                <input type="email" placeholder='Your Email' required className='w-full border rounded border-gray-400 px-2 py-3 mt-2' />
            </div>
        </div>
        <div className='mt-4 text-left'>
            Message
            <textarea placeholder='Message' required className='w-full h-40 border border-gray-400 py-3 px-2 resize-none rounded' ></textarea>
        </div>
        <button className='bg-blue-500 px-7 py-2 mt-5 rounded cursor-pointer text-white'>Send Message</button>
      </form>

    </motion.div>
  )
}

export default Contact