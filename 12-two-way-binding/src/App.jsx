import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const SubmitHandler =(e) =>{
    e.preventDefault()
    console.log('Form submited by',title);

    settitle('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{SubmitHandler(e)}}>
        <input 
        type="text" 
        placeholder='Enter your name' 
        value={title}
        onChange={(e)=>{
          settitle(e.target.value)
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App