import React, { useState } from 'react'

const App = () => {

  const [task, setTask] = useState([])

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const submithandler = (e) => {
    e.preventDefault()
    const copytask = [...task]

    copytask.push({title,details})

    setTask(copytask)
    
    setTitle('')
    setDetails('')
  }

  const DeleteNote=(idx) => {
    
    const copytask = [...task]

    copytask.splice(idx,1)
    
    setTask(copytask)
  }

  return (
    <div  className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{submithandler(e)}} className='flex flex-col gap-4 items-start lg:w-1/2 p-10 '>

        <h1 className='text-xl font-bold'>Add Notes:</h1>
        
        {/* HEADING INPUT */}
        <input 
        type="text" 
        placeholder='Enter Notes Heading' 
        className='px-5 w-full font-medium outline-none py-2 border-2 rounded '
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />

        {/* NOTES INPUT */}
        <textarea 
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        type="text"
        className='px-5 py-2 w-full font-medium outline-none h-30 border-2 rounded '
        placeholder='Write Details'
        />

        <button className='bg-white active:scale-98 outline-none font-medium w-full text-black px-5  py-2 rounded'>
          Add Notes
        </button>

      </form>
      <div className=' p-10 lg:w-1/2 lg:border-l-2 bg-black'>
        <h1 className='text-xl font-bold'>Recent Notes:</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
        
        {task.map(function(elem,idx){

        return <div key={idx} className=' flex flex-col justify-between items-start relative h-50 w-40 p-4  rounded-2xl text-black bg-cover bg-[url("https://imgs.search.brave.com/dSxRgN2Dn-pJKotKs187kjigu3DJC7tRM0gM4-i-MmI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Y2LzUy/LzdjL2Y2NTI3YzI1/YzU4ODg0NjIzYjk0/ZmZlNGE5ZTUxNTJi/LmpwZw")] '>
          <div>
            <h3 className='font-bold text-xl leading-tight'>{elem.title}</h3>
            <p className='text-gray-400 leading-tight font-medium mt-4'>{elem.details}</p>
          </div>
          
          <button onClick={()=>{
            DeleteNote(idx)
          }} className='w-full bg-red-500 cursor-pointer active:scale-95 text-white rounded py-1 text-xs font-bold '>Delete</button>
          
          </div>
          
        })}
      
      </div>
      </div>
    </div>
  )
}

export default App
