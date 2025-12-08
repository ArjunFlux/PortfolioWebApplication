import React from 'react'
import { TfiWorld } from "react-icons/tfi";
import { IoLogoAndroid } from "react-icons/io";
import { MdOutlineDesignServices } from "react-icons/md";
import { MdGraphicEq } from "react-icons/md";

function SecondPage() {
  const data = [
    {
      WorkName : "Web Designer",
      Paragraph : "Web development is the process of building & programming....",
      ImageTag:<TfiWorld size={50} className='text-white p-2 m-8 border-1 border-white bg-pink-400 rounded-2xl'/>,
    },
    {
      WorkName : "Mobile App",
      Paragraph : "Mobile App development involes creating software for mobile devices",
      ImageTag:<IoLogoAndroid size={50} className='text-white p-1 m-8 border-1 border-white bg-pink-400 rounded-2xl'/>,
    },
    {
      WorkName : "UI/UX Design",
      Paragraph : "UI/UX Design focuses on creating a seamless user experiance",
      ImageTag:<MdOutlineDesignServices size={50} className='text-white p-1 m-8 border-1 border-white bg-pink-400 rounded-2xl'/>,
    },
    {
      WorkName : "Grahpic Design",
      Paragraph : "Creative design solutions to enhance visual communication....",
      ImageTag:<MdGraphicEq size={50} className='text-white m-8 border-1 p-1 border-white bg-pink-400 rounded-2xl'/>,
    }
  ]
  return (
    <div className='h-[90vh] mt-15 w-full'>
      <div className='text-center pt-15 font-serif'>
        <p className='text-2xl'>What I Offer</p>
        <p className='text-5xl pt-2'>My Service</p>
        <p className='pt-5'>I am a Frontend Developer from Delhi, India with hand on Experiance on Multiple projects like<br/> <span className='text-violet-400'>Indore Plants , Estate Homes and Wrouple</span></p>
      </div>
      <div className='flex justify-center gap-10 mt-20 px-10'>
        {data.map((d,index)=>(
          <div key={index} className='bg-white h-[35vh] w-[25vw] text-black rounded-2xl transform hover:scale-90 hover:shadow-2xl transition duration-300 border-1 border-black cursor-pointer'>
              <div>
                {d.ImageTag}
                <p className='font-serif text-[20px] ml-5'>{d.WorkName}</p>
                <p className='px-5 pt-4 font-light'>{d.Paragraph}</p>
                <button className='ml-5 mt-4 font-serif'>Read More...</button>
              </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SecondPage
