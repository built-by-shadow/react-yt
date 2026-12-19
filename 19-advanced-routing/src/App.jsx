import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import About from './Pages/About'
import Product from './Pages/Product'
import Home from './Pages/Home'
import { Routes, Route } from 'react-router-dom'
import PageNotFound from './Pages/PageNotFound'
import ProductB from './Pages/ProductB'
import ProductA from './Pages/ProductA'
import Courses from './Pages/Courses'
import Course_detail from './Pages/Course_detail'
import Nav2 from './Components/Nav2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Nav2/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<Course_detail />} />
        <Route path='/product' element={<Product />} >
          <Route path='producta' element={<ProductA />} />
          <Route path='productb' element={<ProductB />} />
        </Route>

        <Route path='*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
