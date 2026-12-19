import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className=' py-4 px-5 bg-cyan-200 text-black text-lg items-center font-medium flex justify-between'>
      <h2>Shadow Coders</h2>
      <div className='  flex gap-10 '>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/courses'>Courses</Link>
        <Link to='/product'>Product</Link>
      </div>
    </div>
  )
}

export default Navbar
