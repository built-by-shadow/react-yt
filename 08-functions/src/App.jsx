

const App = () => {
  function btnclicked(){
    console.log('button is clicked')
  }

  function inputchanging(elem){
    console.log(elem.target.value)
  }

  function run(elem){
    console.log(elem.clientX)
  }

  return (
    <div>
      <div onMouseMove={run} className="box"></div>
      <div  onWheel={(elem)=>{
      console.log(elem.deltaY)
    }}>
      <div className="page1">
        <input onChange={inputchanging} type="text" placeholder='Enter a text...' />
        <button onClick={btnclicked} className='btn'>Click here!!!</button>
      </div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
    </div>
  )
}

export default App