
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {
  return (
    <div  className='pt-4 pb-15 gap-6 flex px-18 justify-between items-center h-[90vh] '>
      <LeftContent/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1content
