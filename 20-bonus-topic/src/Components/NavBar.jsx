import React from 'react'

const NavBar = (props) => {
  return (
    <div>
      <button onClick={()=>{
        props.setTheme('Dark')
      }}>Change theme</button>
    </div>
  )
}

export default NavBar
