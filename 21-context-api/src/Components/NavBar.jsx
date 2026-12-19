import Nav2 from './Nav2'
import { useContext } from 'react'
import ThemeContext, { ThemeDataContext } from '../Context/ThemeContext'

const NavBar = () => {
    const [theme] = useContext(ThemeDataContext)
    return (
        <div className={theme} >
            <h2>Shadow</h2>
            <Nav2 />
        </div>
    )
}

export default NavBar
