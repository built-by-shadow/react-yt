import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import NavBar from './Components/NavBar'


const App = () => {
  return (
    <div>
      <div className='nav'>
        <div className='logo'>
          <img src="https://imgs.search.brave.com/eOwnU2_JV-dUNoAV52GsthWwmm2QIMj-BpUO1HugVEE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmcu/cG5ndHJlZS5jb20v/cG5nLXZlY3Rvci8y/MDI0MTExMC9vdXJt/aWQvcG5ndHJlZS1o/YWNrZXItY2xpcGFy/dC13aXRoLWxhcHRv/cC10cmFuc3BhcmVu/dC1iYWNrZ3JvdW5k/LXBuZy1pbWFnZV8x/NDM4ODAzNC5wbmc" alt="" />
        <h3>Shadow Codes</h3>
        </div>
        <NavBar/>
      </div>
      <Routes>
        <Route path='/' element= {<Home/>} ></Route>
        <Route path='/About' element= {<About/>} ></Route>
        <Route path='/Contact' element= {<Contact/>} ></Route>
      </Routes>

    </div>
  )
}

export default App
