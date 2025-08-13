import React from 'react'
import { Link } from 'react-router-dom'

const Nevbar = () => {
  return (
    <div>
        <li>
      <Link to="/home">Home</Link>
      <Link to="/about">About</Link>
      <Link to="images">Images</Link>
            <Link to="create">ADD post</Link>

      </li>
    </div>
  )
}

export default Nevbar
