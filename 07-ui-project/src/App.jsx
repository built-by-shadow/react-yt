import Section1 from './Components/Section-1/Section1'
import Section2 from './Components/Section-2/Section2'

const App = () => {
  const users=[
    { 
      color:'indigo',
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'Prime customers, that have access to bank credit and are satisfied with the current product', 
      tag:'Satisfied'
    },
    {
      color:'firebrick',
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'Prime customers, tha have access to bank credit and are not satisfied with the current service', 
      tag:'Underserved'
    },
    {
      color:'midnightblue',
      img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'Customers from near-prime and sub-prime segments with no access to bank credit', 
      tag:'Underbanked'
    }
  ]

  return (
    <div >
      <Section1 users={users} />
      <Section2/>
    </div>
  )
}

export default App