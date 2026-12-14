import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Components/Card'

const App = () => {

  const [UserData, setUserData] = useState([])

  async function getData() {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${Index}&limit=14`)

    setUserData(response.data)
  }

  const [Index, setIndex] = useState(1)

  useEffect(function () {
    getData()
  }, [Index])


  let PrintUserData = <h3 className='font-semibold text-gray-400 top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-2xl'>Loading...</h3>
  if (UserData.length > 0) {
    PrintUserData = UserData.map(function (elem, idx) {
      return <div>
        <Card elem={elem} />
      </div>
    })
  }



  return (
    <div className='bg-black overflow-auto text-white h-screen '>

      <div className=' h-[80%] flex flex-wrap gap-4 p-2.5'>
        {PrintUserData}
      </div>

      <div className='justify-center items-center p-4 gap-5 flex'>

        <button
          style={{ opacity: Index == 1 ? 0.5 : 1 }}
          className='bg-amber-300 text-black rounded px-4 text-sm cursor-pointer py-2 active:scale-95 font-semibold'
          onClick={() => {
            if (Index > 1) {
              setIndex(Index - 1)

              setUserData([])
            }
          }}
        >
          Prev
        </button>
        <h4> Page {Index}</h4>
        <button
          className='bg-amber-300 text-black rounded px-4 text-sm cursor-pointer py-2 active:scale-95 font-semibold'
          onClick={() => {
            setUserData([])
            setIndex(Index + 1)

          }}
        >
          Next
        </button>
      </div>

    </div>
  )
}

export default App