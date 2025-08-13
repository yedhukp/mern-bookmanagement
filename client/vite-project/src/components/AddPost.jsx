import React, { useState } from 'react'
import { createpost } from '../Api/Post'
import { useNavigate } from 'react-router-dom'

const AddPost = () => {
  const navigation = useNavigate()
    const [title,settitle]=useState('')
    const [description,setdescription]= useState('')
    
    const handlesubmit = async(e)=>{
        e.preventDefault()
        try {
            await createpost({title,description})
            alert("post created")

            console.log(title,description);

            navigation('/getbooks')
            
        } catch (error) {
            console.error("error cured");
            
        }
    }

  return (
    <div>
              <form onSubmit={handlesubmit}>
            <input placeholder="Title" value={title} onChange={(e) => settitle(e.target.value)} />
            <textarea placeholder="Content" value={description} onChange={(e) => setdescription(e.target.value)} />
            <button type="submit">Create</button>
        </form>

    </div>
  )
}

export default AddPost
