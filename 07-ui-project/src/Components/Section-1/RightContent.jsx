
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 flex flex-nowrap gap-8 p-4 overflow-x-auto'>
      {props.users.map(function(elem,idx){

        return <RightCard color={elem.color} img={elem.img} tag={elem.tag} intro={elem.intro} id={idx+1} key={idx}/>
      })}
    </div>
  )
}

export default RightContent
