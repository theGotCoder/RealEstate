import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className=' py-10 p-6 md:px-20 lg:px-32 bg-blue-950 w-full'>
            <div className='container mx-auto flex flex-col  gap-3 justify-between  md:flex-row'>
                <div className='w-full md:w-1/3'>
                    <img src={assets.logo_dark} alt="" />
                    <p className='text-gray-400 mt-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit ea eligendi libero minima repellendus dicta, veniam error soluta mollitia doloribus corrupti distinctio autem tenetur dignissimos corporis, harum nesciunt officia ducimus.</p>
                </div>
                <div className='w-full md:w-1/4'>
                    <h1 className='text-white font-bold text-2xl mb-5'>Company</h1>
                    <div className='flex flex-col gap-2 '>
                        <a href="#Home" className='text-gray-400 hover:text-white'>Home</a>
                        <a href="#About" className='text-gray-400 hover:text-white'>About</a>
                        <a href="#Project" className='text-gray-400 hover:text-white'>Project</a>
                        <a href="#Testimonials" className='text-gray-400 hover:text-white'>Testimonials</a>
                        <a href="#Contact" className='text-gray-400 hover:text-white'>Contact</a>

                    </div>

                </div>
                <div className='w-full md:w-1/3'>
                        <h1 className='text-white font-bold text-2xl mb-5'>Subscribe to our newsletter</h1>
                        <p className='text-gray-400 mb-5'> The latest news, articles, and resources, sent to your inbox weekly.</p>
                        <div className='flex gap-2 items-center'>
                            <input type="email"  placeholder='Enter Your Email' className='h-10 px-2 placeholder:text-gray-100 md:w-auto w-full rounded bg-gray-500  focus:outline-none' />
                            <button className='bg-blue-500 px-7 py-2  rounded cursor-pointer text-white'>Subscribe</button>
                        </div>
                </div>
            </div>
            <div className='text-center  border-t-1 mt-10 border-gray-500 pt-10 text-gray-300'>
                Copyright 2025 © CodeEx. All Right Reserved.
            </div>
        </div>
    )
}

export default Footer