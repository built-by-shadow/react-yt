import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Nav2 = (props) => {
    const [Theme,setTheme] = useContext(ThemeDataContext)
    return (
        <div className='nav2'>
            <h4>Home</h4>
            <h4>About</h4>
            <h4>Contact</h4>
            <h4>Servicess</h4>
            <h4>{Theme}</h4>
        </div>
    )
}

export default Nav2
