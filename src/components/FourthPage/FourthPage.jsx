import React from 'react'
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { handlesuccess } from '../../../utlity';
function FourthPage() {
    const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_tkk3xpd', 'template_8hft32l', form.current, {
        publicKey: 'WgDvkUPNQQ8SLq_rZ',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          handlesuccess("Email Send...")
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <div className='h-[90vh] w-full mt-20 font-serif'>
      <div className='text-center pt-6'>
        <p className='text-xl'>Connect With Me</p>
        <p className='text-5xl'>Get in touch</p>
        <p className='pt-4 leading-8'>I'd love to hear from you! If you have any Question,comments or feedback please use the form <br/>below</p>
      </div>
    <form ref={form} onSubmit={sendEmail} className='grid grid-cols-2'>
      <input type="text" name="name" placeholder='Enter the name here : 'className='w-[30vw] h-[5vh] mt-10 border-1 border-black px-5 ml-[200px]'/>
      <input type="email" name="email" placeholder='Enter the email here : 'className='w-[30vw] h-[5vh] mt-10 ml-[140px] border-1 border-black px-5' />
      <textarea name="message"  placeholder='Enter the message here : ' rows={10} cols={50} className='w-[50vw] mt-10 col-span-2 ml-[330px] px-5 border-1 border-black'/>
      <input type="submit" className='border-1 border-black px-10 py-2 mt-10 col-span-2 mx-auto bg-black cursor-pointer text-white' placeholder='done' />
    </form>
  </div>
  )
}

export default FourthPage
