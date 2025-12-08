import React from 'react'

function ThirdPage() {
  const data =[
    {
      ImageTag : "/BackGroundPhoto-1.png",
      WebSiteName:"Wrouple",
      VideoOfTheHover:"/Screen Recording 2025-08-23 163211.mp4",
    },
    {
      ImageTag : "/BackGroundPhoto-2.png",
      WebSiteName:"IndorePlants",
      VideoOfTheHover:"/Screen Recording 2025-07-28 043432.mp4",
    },
    {
      ImageTag : "/Screenshot 2025-08-23 154645.png",
      WebSiteName:"MusicUp",
      VideoOfTheHover:"/Screen Recording 2025-08-23 162939.mp4",
    },
    {
      ImageTag : "/BackGroundPhoto-4.png",
      WebSiteName:"EstateHomes",
      VideoOfTheHover:"/Screen Recording 2025-07-20 124616.mp4",
    }
  ]
  return (
    <div className='h-[90vh] mt-20 w-full font-serif'>
      <div className='text-center pt-10'>
        <p className='text-2xl'>My portfolio</p>
        <p className='text-5xl mt-1'>My Latest Work</p>
        <p className='mt-2 leading-9'>Welcome to my web development portfolio! Explore a collection of projects showcasing my <br/> expertise in my feild</p>
      </div>
      <div className='flex justify-center gap-5 pt-20'>
    {data.map((d,index)=>(
      <div key={index} className='h-[30vh] w-[22vw] flex items-center justify-center cursor-pointer group'>
        <img src={d.ImageTag} alt={d.WebSiteName} className='h-[100%] w-[100%] object-fit rounded-xl'/>
        <div className='absolute border-1 border-black h-[30vh] w-[23vw] mt-80 ml-20 bg-amber-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-400 rounded-2xl'>
          <video src={d.VideoOfTheHover} alt="This is the screen recording" className='h-[100%] w-[100%] object-contain'  autoPlay muted loop/>
        </div>
      </div>
    ))}
      </div>
    </div>
  )
}

export default ThirdPage
