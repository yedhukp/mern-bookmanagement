import React, { useState } from 'react'
import { getpost } from '../Api/Post'
import {  useNavigate } from 'react-router-dom'

const Getbook = () => {
    const navigate = useNavigate()
    const [books, setbooks]= useState([])

    const handlebooks = async()=>{
        try {
            const res = await getpost()
             setbooks(res)

        } catch (error) {
            
        }
    }
    handlebooks()
  return (
    <div>
      {books.map(i=>(
        <div key={i._id}>
             <h2>${i.title}</h2>
         <p> ${i.description}</p>
         <button onClick={()=> navigate(`/bookid/${i._id}`)}>
            View Details
         </button>
        </div>
        
      ))}
    </div>
  )
}

export default Getbook
