import React from 'react'
import { FaCode } from "react-icons/fa";
import { RiGraduationCapLine } from "react-icons/ri";
import { VscProject } from "react-icons/vsc";
import { VscVscode } from "react-icons/vsc";
import { SiPycharm } from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";
import { CgFigma } from "react-icons/cg";
import {motion, useMotionValue, useSpring, useTransform} from "framer-motion";
function FirstPage() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);
    const rotateX = useTransform(mouseYSpring,[-0.5,0.5],["17.5deg","-17.5deg"]);
    const rotateY = useTransform(mouseXSpring,[-0.5,0.5],["17.5deg","-17.5deg"]);
  const HandleMouseMove= (e)=>{
    const rect = e.target.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;    
    const mouseY = e.clientY - rect.top;    
    const xPct = (mouseX/width) - 0.5;
    const yPct = (mouseY/height) - 0.5;
    x.set(xPct);
    y.set(yPct);

  };
  return (
    <div className='h-[90vh] mt-20 w-full pt-3 font-serif'>
      <div className='text-center'>
        <p className='text-2xl'>Introduction</p>
        <p className='text-5xl pt-3'>About me</p>
      </div>
      <div className='flex pt-10'>
        <motion.div className='h-[65vh] w-[40vw]' style={{rotateX,rotateY}} onMouseMove={HandleMouseMove} draggable={false} >
            <img src='/WhatsApp Image 2025-08-23 at 2.11.36 PM.jpeg' alt='Photo of The Ower' className='h-[55vh] w-[30vw] rounded-[100px] relative left-[15%] top-[20px] hover:shadow-2xl hover:scale-90 hover:shadow-pink-300 duration-300 cursor-pointer'/>
        </motion.div>
        <div className='h-[65vh] w-[60vw] leading-8'>
            <p className='py-8 px-5'>A <span className='text-red-500'>MERN stack developer</span> is a full-stack developer who specializes in building web applications using the MERN stack, an acronym for four key technologies: MongoDB, Express.js, React, and Node.js. This stack uses JavaScript for both the front and back ends of a web application, creating a unified and efficient development environment.</p>
            <div className='flex px-6 gap-[20px] '>
              <div className='border-1 border-gray-400 h-[30vh] w-[30vw] rounded-4xl transform hover:scale-90 hover:shadow-2xl transition duration-300 cursor-pointer'>
                  <FaCode size={40} className='relative left-[15%] top-[10%] font-light'/>
                  <p className='mt-13 ml-7 text-[20px] font-semibold'>Languages</p>
                  <p className='mt-6 ml-7'>HTML,CSS,JavaScript<br/>React Js , Python , C++</p>
              </div>
              <div className='border-1 border-gray-400 h-[30vh] w-[30vw] rounded-4xl transform hover:scale-90 hover:shadow-2xl transition duration-300 cursor-pointer'>
                  <RiGraduationCapLine size={40} className='relative left-[15%] top-[10%] font-light'/>
                  <p className='mt-13 ml-7 text-[20px] font-semibold'>Education</p>
                  <p className='mt-6 ml-7'>B.Tech in Computer<br/> Science</p>
              </div>
              <div className='border-1 border-gray-400 h-[30vh] w-[30vw] rounded-4xl transform hover:scale-90 hover:shadow-2xl transition duration-300 cursor-pointer'>
                  <VscProject size={40} className='relative left-[15%] top-[10%] font-light'/>
                  <p className='mt-13 ml-7 text-[20px] font-semibold'>Projects</p>
                  <p className='mt-6 ml-7'>Built more than<br/> 5+ Projects</p>
              </div>
            </div>
            <div>
              <p className='ml-6 mt-5 font-bold'>Tools I use</p>
              <div className='flex ml-5 mt-4 gap-5'>
                <VscVscode size={35} className='text-blue-400 '/>
                <IoLogoFirebase size={35} className='text-yellow-400 '/>
                <CgFigma size={35} className='text-green-500 '/>
                <SiPycharm size={35} className='text-blue-800 '/>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}
export default FirstPage
