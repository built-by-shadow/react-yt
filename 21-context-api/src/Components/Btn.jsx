import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Btn = () => {

    const [theme,settheme] = useContext(ThemeDataContext)
    const changetheme = ()=>{
        settheme('Dark')
    }
    return (
        <div>
            <button onClick={changetheme}>Change Theme</button>
        </div>
    )
}

export default Btn
