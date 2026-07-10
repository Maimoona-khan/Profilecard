import React from 'react'
import { FaYoutube,FaFacebook, FaFacebookMessenger,FaGithub } from "react-icons/fa";


const Card = ({ name, description, image }) => {
  return (
    <div className=' w-[300px] rounded-lg border border-blue-300 m-4 overflow-hidden relative '>
      <div className="img w-full h-[125px] bg-blue-500">
        <img className='h-30 w-30 rounded-full absolute left-23 translate-[50%,50%] top-11 p-1 bg-white border border-blue-500 border-[3px]' src={image} alt={name} />
      </div>
      <div className="details mt-10 mb-4">
      <h2 className='text-2xl text-center font-bold'>{name}</h2>
      <p className='text-center text-gray-700'>{description}</p>
      <div className="links flex item-center justify-center gap-4 mt-3">
        <a className='text-2xl text-red-600'><FaYoutube/></a>
        <a className='text-2xl text-blue-700' ><FaFacebook/></a>
        <a className='text-2xl text-blue-500'>< FaFacebookMessenger/></a>
        <a className='text-2xl '><FaGithub/></a>
      </div>

      <div className="btn flex justify-center gap-3 mt-10 ">
        <button className='border bg-blue-500 text-white rounded px-3 py-1 hover:bg-blue-600 scale-105'>Subscribe</button>
        <button className='border bg-blue-500 text-white rounded px-3 py-1'>Message</button>
      </div>
      </div>
    </div>
  )
}

export default Card;
