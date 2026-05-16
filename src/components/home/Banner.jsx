import React from 'react'
import banner1 from "../../assets/images/banner1.jpg";
import banner2 from "../../assets/images/banner2.jpg";

const Banner = () => {
  return (
    <div className='w-full h-150 flex gap-15 justify-center items-center'>
      <div className='relative px-10 h-120 w-250 rounded-xl overflow-hidden'>
        <h1 className='absolute text-[#f1f1f1] text-4xl px-10 py-4 top-15 left-30'>Sales</h1>
        <h1 className='absolute text-white text-7xl px-10 py-4 top-30 left-30'>Upto 40% off</h1>
        <img className='rounded-xl' src={banner1} alt="" />
      </div>
      <div className='relative px-10 h-120 w-250 rounded-xl overflow-hidden'>
        <h1 className='absolute top-18 left-20 text-3xl text-[#dad8d2]'>New Arrival</h1>
        <h1 className='absolute top-30 left-20 text-7xl text-white'>Just <br /> Dropped</h1>
        <img className='rounded-xl' src={banner2} alt="" />
      </div>
      
    </div>
  )
}

export default Banner
