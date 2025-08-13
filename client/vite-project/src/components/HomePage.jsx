import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div>
      <h3>homepage</h3>
     <button><Link to='/contactpage'>Contact page</Link></button> 
    </div>
  )
}

export default HomePage
