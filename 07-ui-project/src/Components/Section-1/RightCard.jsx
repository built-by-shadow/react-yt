
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-70 rounded-4xl relative overflow-hidden shrink-0'>
      <img  className='object-cover h-full' src={props.img} alt="" />

      <RightCardContent color={props.color} tag={props.tag} intro={props.intro} id={props.id}/>
    </div>
  )
}

export default RightCard