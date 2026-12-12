import React, { useState } from 'react'

const App = () => {


  const [num, setnum] = useState(0)

  function incNum(){
    setnum(num+1)
  }

  function decNum(){
    setnum(num-1)
  }

  function jump5(){
    setnum(num+5)
  }

  return (

    <div>
      <div className="main">
        <h1 className='title'>Numbers</h1>
      <h1  className='num'><span>{num}</span></h1>
      </div>

      <div className="btns">
        <button onClick={incNum}>increase</button>
        <button  onClick={decNum}>decrease</button>
        <button  onClick={jump5}>Jump By 5</button>
      </div>
    </div>
  )
}

export default App