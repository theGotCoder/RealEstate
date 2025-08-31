import React, { useRef } from 'react'
import { assets, projectsData } from '../assets/assets'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation} from "swiper/modules";
import { motion } from "motion/react"

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const Project = () => {

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <motion.div 
     initial={{opacity:0 , x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1 , x:0}}
      viewport={{once:true}}
    className='container mx-auto w-full overflow-hidden flex flex-col p-14 md:px-20 lg:px-32' id='Project'>
      <div
      className='flex flex-col  justify-center items-center mb-5'>
        <h1 className='text-2xl font-bold mb-2 md:text-4xl'>Project <span className='underline underline-offset-4 decoration-2 font-normal'>Completedw</span></h1>
        <p className=' text-center max-w-80 text-gray-500 mb-3'>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>
      </div>

      <div className='flex flex-col mb-10'>
        <div className='flex justify-end items-end gap-2'>
          <img src={assets.left_arrow} alt="" className='p-4 bg-gray-400 cursor-pointer' ref={prevRef} id="custom-prev" />
          <img src={assets.right_arrow} alt="" className='p-4 bg-gray-400 cursor-pointer' ref={nextRef} id="custom-next" />
        </div>
      </div>

      <div className="overflow-hidden">
      <Swiper
        modules={[Navigation]}
    spaceBetween={15}
    loop={false}
    className="mySwiper"
    onInit={(swiper) => {
            // 👇 Swiper ko explicitly custom buttons bind karna
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          breakpoints={{
    320: {  // Mobile
      slidesPerView: 1,
      spaceBetween: 10,
    },
    640: {  // Small tablets
      slidesPerView: 3,
      spaceBetween: 15,
    },
    1024: { // Desktop
      slidesPerView: 3,
      spaceBetween: 20,
    },
  }}
  >
        {projectsData.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full ">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover"
              />
              <div className="absolute right-0 left-0 bottom-5 flex justify-center">
                <div className="w-3/4 px-4 py-3 bg-gray-300 shadow-md">
                  <h1 className="font-bold">{project.title}</h1>
                  <p className='text-slate-500'>
                    {project.price} <span>|</span> {project.location}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </motion.div>
  )
}

export default Project