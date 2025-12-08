import React from 'react'
import { CiLocationArrow1 } from "react-icons/ci";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { NavLink } from 'react-router-dom';
function NavBar() {
  const NameTagRef = useRef(null);
  const NavBarRef = useRef(null);
  const ContactButtonRef = useRef(null);
  useGSAP(()=>{
    gsap.from(NameTagRef.current,{
      x:-50,
      opacity:0,
      duration:1,
    })
    gsap.from(NavBarRef.current,{
      y:-100,
      opacity:0,
      duration:1,
    })
    gsap.from(ContactButtonRef.current,{
      x:-100,
      opacity:0,
      duration:1,
    })
  },{})
  return (
    <div className='flex justify-between h-[10vh] w-full fixed top-0 left-0 z-20 backdrop-blur-2xl'>
      <div ref={NameTagRef}>
        <p className='pl-[60px] pt-[20px] font-bold text-3xl transform hover:underline transition-all duration-400 cursor-pointer'>Parth <span className='text-red-500'>.</span></p>
      </div>
      <div className='border-1 border-black h-fit py-[10px] w-[500px] text-center font-semibold mt-[20px] rounded-3xl shadow-2xl shadow-pink-300 hover:ring-2 hover:ring-pink-300 cursor-pointer' ref={NavBarRef}>
        <ul>
          <NavLink to={`/`}><a>Home</a></NavLink>
          <NavLink to={'/about'}><a className='ml-[30px]'>About</a></NavLink>
          <NavLink to={'/service'}><a className='ml-[30px]'>Service</a></NavLink>
          <NavLink to={'/work'}><a className='ml-[30px]'>My Work</a></NavLink>
          <NavLink to={'/contact'}><a className='ml-[30px]'>Contact Me</a></NavLink>
        </ul>
      </div>
      <NavLink to={`/contact`}>
        <div className='flex border-2 border-black h-fit w-fit mt-[20px] px-[25px] mr-[50px] py-[8px] rounded-2xl hover:ring-2 hover:ring-pink-500 hover:bg-black hover:text-white cursor-pointer' ref={ContactButtonRef}>
          <button className='font-serif font-semibold'>Contact</button><CiLocationArrow1 className='mt-1 ml-2 ' size={20}/>
        </div>
      </NavLink>
    </div>
  )
}
export default NavBar
