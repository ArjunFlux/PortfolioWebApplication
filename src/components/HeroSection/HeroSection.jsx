import React from "react";
import { FaRegFaceGrinBeam } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";
import { MdFileDownload } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

function HeroSection() {
  const PhotoTag1 = useRef(null);
  const LineTagRef = useRef(null);
  useGSAP(() => {
    gsap.from(PhotoTag1.current, {
      y: -5,
      repeat: Infinity,
      yoyo: true,
      duration: 1,
    });
    gsap.from(LineTagRef.current, {
      scale: 0,
      opacity: 0,
      duration: 1,
    });
  }, {});
  return (
    <div className="h-[100vh] relative top-[90px]">
      <div>
        <img
          src="/WhatsApp Image 2025-08-22 at 6.00.27 PM.jpeg"
          alt="Photo of Parth upadhyay"
          className="h-[20vh] ml-[44%] mt-[45px] rounded-[40%] hover:shadow-2xl cursor-pointer hover:ring-1 hover:ring-violet-400 hover:shadow-violet-400"
          ref={PhotoTag1}
        />
        <div className="flex justify-center mt-4" ref={LineTagRef}>
          <p className=" text-[25px] font-light mt-[15px] font-serif">
            Hi <span className="text-red-500">I</span> am Parth Upadhyay
          </p>
          <FaRegFaceGrinBeam className="mt-5 ml-4" size={30} />
        </div>
        <div className="text-center text-6xl font-serif leading-20 mt-5">
          <p>
            MERN Stack Developer <br /> Based in Delhi{" "}
            <span className="text-red-400">.</span>
          </p>
          <p className="text-xl font-normal leading-9 mt-6">
            I am a Full Stack Developer from Delhi, India with 2+ year of
            experiance in multiple <br /> projects like{" "}
            <span className="text-violet-400">
              Indore Plants , Estate Homes and Wrouple
            </span>{" "}
          </p>
        </div>
        <div className="flex justify-center mt-12 gap-10">
          <Link to={"/contact"}>
            <div className="flex border-1 border-black px-7 py-2 rounded-4xl bg-black text-white hover:translate-y-[-10px] transition duration-200 cursor-pointer">
              <button className=" text-2xl font-serif cursor-pointer">
                Contact me
              </button>
              <IoIosArrowRoundForward className="mt-1 ml-3" size={20} />
            </div>
          </Link>
          <a href="/Parth upadhyay  web developer (1).pdf" download={'/Parth upadhyay  web developer (1).pdf'}>
            <div className="flex border-1 border-black px-7 rounded-4xl py-1 hover:translate-x-[10px] transition duration-200 cursor-pointer">
              <button className=" text-xl font-serif">my resume</button>
              <MdFileDownload className="mt-3 ml-3" size={30} />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
