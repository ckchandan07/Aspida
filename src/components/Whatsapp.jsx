import React from 'react'
import whatsappicon from "../assets/image/what'sapp/whatsappde.gif"
const Whatsapp = () => {
  return (
    <div className='w-[100px] fixed bottom-[40px] right-0 hover:right-0 duration-500 cursor-pointer z-50'>
      <img src={whatsappicon} alt="" />
    </div>
  )
}

export default Whatsapp;
