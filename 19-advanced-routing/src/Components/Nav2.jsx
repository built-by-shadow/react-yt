import React from 'react'
import { useNavigate } from 'react-router-dom'

const Nav2 = () => {

    let navigate = useNavigate()


    return (
        <div className='flex px-5 py-3 bg-cyan-800'>
            <button
                onClick={() => {
                    navigate('/')
                }}
                className='bg-emerald-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-95'>Return to Home page
            </button>
            <button
                onClick={() => {
                    navigate(-1)
                }}
                className='bg-emerald-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-95'>Back
            </button>
            <button
                onClick={() => {
                    navigate(+1)
                }}
                className='bg-emerald-400 px-5 py-2 m-2 rounded cursor-pointer active:scale-95'>Next
            </button>
        </div>
    )
}

export default Nav2
