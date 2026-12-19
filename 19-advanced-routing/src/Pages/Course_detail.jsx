import React from 'react'
import { useParams } from 'react-router-dom'

const Course_detail = () => {

  const params = useParams()
  console.log(params.id);
  

  return (
    <div>
      <h1> {params.id} Course Detail Page</h1>
    </div>
  )
}

export default Course_detail
