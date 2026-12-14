import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {

  const [A, setA] = useState(0)
  const [B, setB] = useState(0)


  function Achanging(){
    console.log('A is changing...')
  }
  function Bchanging(){
    console.log('B is changing...')
  }

  useEffect(() => {  
    return () => {
      Achanging()
    }
  }, [A])

  useEffect(() => {  
    return () => {
      Bchanging()
    }
  }, [B])

  return (
    <div>
      <h1>This is adding {A} </h1>
      <h1>This is Substracting {B} </h1>
      
      <button onClick={()=>{setA(A+1)}}>Click A</button>
      <button onClick={()=>{setB(B-1)}}>Click B</button>


    </div>
  )
}

export default App