import React, { useState } from 'react'
import logo_icon from '../assets/logo.svg'
import menu_icon from '../assets/menu_icon.svg'
import cross_icon from '../assets/cross_icon.svg'



const NavBar = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className='absolute top-0 left-0 w-full z-10 overflow-hidden'>
            <div className=' container mx-auto flex items-center justify-between py-2 px-4 md:px-20 lg:px-30'>
                <img src={logo_icon} alt="" />
                <div className='gap-7 hidden md:flex text-white'>
                    <a href="#Home" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>Home</a>
                    <a href="#About" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>About</a>
                    <a href="#Project" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>Projects</a>
                    <a href="#Testimonials" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>Testimonails</a>
                    <a href="#Contact" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>Contact</a>

                </div>
                <button className='px-5 py-2 rounded border-none text-white hover:text-black hover:bg-gray-200 duration-150 transition-all hidden md:block font-medium uppercase'>Sign In</button>
                <button className='md:hidden' onClick={()=> setMenuOpen(!menuOpen)}>
                {
                   menuOpen ? <img src={cross_icon} alt="" className='size-8' /> : <img src={menu_icon} alt="" />
                }
                </button>

            </div>

            <div className={` md:hidden  transition-all duration-200 ${menuOpen ? 'black_bg opacity-100' : 'opacity-0'}`}>
                <div className={`absolute right-0 top-0 md:hidden w-[60%] bg-gray-300 h-full transition-all duration-200 text-center ${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-[500px] opacity-0'}`}>
                    <div className='gap-7 flex flex-col md:hidden items-center justify-center pt-20  text-black'>
                        <a href="#Home" className='cursor-pointer hover:text-gray-900 uppercase font-medium'>Home</a>
                        <a href="#About" className='cursor-pointer hover:text-gray-900 uppercase font-medium'>About</a>
                        <a href="#Project" className='cursor-pointer hover:text-gray-900 uppercase font-medium'>Projects</a>
                        <a href="#Testimonials" className='cursor-pointer hover:text-gray-900 uppercase font-medium'>Testimonails</a>
                    <a href="#Contact" className='cursor-pointer hover:text-gray-400 uppercase font-medium'>Contact</a>

                    </div>
                    <a href="#" className=' mt-10 text-center w-25 py-2 rounded border-none text-black hover:text-white hover:bg-gray-600 duration-150 transition-all inline-block md:hidden font-medium uppercase'>Sign In</a>


                </div>
            </div>

        </nav>
    )
}

export default NavBar