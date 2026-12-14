import React from 'react'

const App = () => {
  
  // localStorage.clear() --> clears everything in local storage.
  // localStorage.getItem('key') --> fetches the value given key.
  // localStorage.removeItem('key') --> removes a key:value pair from the local storage.
  // localStorage.setItem('key','value') --> you can push item to the local storage like this.

  // const user = {
  //   'username':'Fani',
  //   'age':'18',
  //   'city':'Hyderabad'

  // }

  // localStorage.setItem('user',JSON.stringify(user))

  const user = JSON.parse(localStorage.getItem('user'))
  console.log(user)

  return (
    <div>
      App
    </div>
  )
}

export default App
