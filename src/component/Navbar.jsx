

import React from 'react'


const Navbar = () => {
  return (
    
        <nav className='flex justify-between bg-slate-700 text-white py-3'>
            <div className='logo'>
                <span className=' font-bold text-2xl mx-8'>
                    itask 

                </span>
            </div>
            <ul className=' flex gap-5 mx-9'>
                <li className='cursor-pointer hover:font-bold transition-all duration-50 '>Home</li>
                <li className='cursor-pointer hover:font-bold transition-all duration-50 '>your task </li>
                
                
            </ul>
        </nav>
      
    
  )
}

export default Navbar
