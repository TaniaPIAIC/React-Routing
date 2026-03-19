import React from 'react'
import { useNavigate } from "react-router-dom";


const Navbar2 = () => {

    let navigate =  useNavigate() 
  return (
    <div className='py-2 px-5 bg-amber-700'>
             <button 
      onClick = {()=>{
       navigate('/')
      }} 
      className="bg-amber-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 text-black">
        Return to Home Page
        </button>

        <button 
      onClick = {()=>{
        navigate(-1)
      }}  
      className="bg-amber-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 text-black">
        Back
        </button>

        <button 
      onClick = {()=>{
        navigate(+1)
      }}  
      className="bg-amber-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 text-black">
        Next
        </button>

    </div>
  )
}

export default Navbar2