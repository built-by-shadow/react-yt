import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <div  className='parent'>
      <Card user='Fani Rudhra' img='https://images.unsplash.com/photo-1790619526506-9f5efc8fa56d?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
      <Card user='Sarthak'  img='https://images.unsplash.com/photo-1793024032048-e83cbe2c2927?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
      <Card user='Aditya Singh' img='https://images.unsplash.com/photo-1793015099217-72891c301405?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
    </div>
  )
}

export default App
