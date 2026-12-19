import React, { useState } from 'react'
import NavBar from './Components/NavBar'

const App = () => {

  const [Theme, setTheme] = useState('light')

  return (
    <div>
      <h1>This is  {Theme} theme!</h1>

      <NavBar Theme={Theme} setTheme={setTheme} />
    </div>
  )
}

export default App
