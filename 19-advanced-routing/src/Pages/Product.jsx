import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <div className='flex justify-center gap-10 py-5'>
        <Link to='/product/producta' >Praduct-A</Link>
        <Link to='/product/productb' >Praduct-B</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Product
