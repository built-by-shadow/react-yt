

const RightCardContent = (props) => {
  return (
    <div className='h-full w-full top-0 left-0 absolute p-8 justify-between flex flex-col'>
        <h2  className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id}</h2>
        <div>
          <p className='text-lg mb-14 text-white leading-relaxed'>{props.intro}</p>
          <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className=' rounded-full text-white  px-5  py-1'>{props.tag}</button>
            <button style={{backgroundColor:props.color}} className='rounded-full text-white  px-2  py-1'><i className='ri-arrow-right-line'></i></button>
          </div>
        </div>
    </div>
  )
}

export default RightCardContent