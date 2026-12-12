import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(10)
  const btnclicked=()=>{
    setnum(prev=>prev+1)
    setnum(prev=>prev+1)
    setnum(prev=>prev+1)
  }

// Batch update  (in use state)

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnclicked}>CLICK</button>
    </div>
  )
}

export default App