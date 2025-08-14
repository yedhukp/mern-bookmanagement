import React, { useEffect, useState } from 'react'
import { deletebook, getid, updatebook } from '../Api/Post'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const BookbyId = () => {
  const navigation = useNavigate()
    const { id } = useParams()
    const [book,setbook] = useState({})
    useEffect   (()=>{

      const  datahandle= async()=>{
      const res= await getid(id)
     console.log(res);

    setbook(res.data)
    
        }
   datahandle()

    //    axios.get(getid())
    //         .then(res => setbook(res.data))
    //         .catch(err => console.error(err));
    },[id]);


    const handlechange = (e)=>{
      const {name,value}= e.target;
      setbook(prev=>({...prev ,[name]:value}))
    }

    const handleupdate= async(e)=>{
e.preventDefault()
      try {
          await updatebook(id,book)
      alert('update succesfuly')
      console.log('update success');
      
      } catch (error) {
        alert('update failed')
      }
    
    }

    const handledelete= async(e)=>{
e.preventDefault()
      try {
          await deletebook(id)
      alert('delete succesfuly')
      
      navigation('/getbooks')
      
      } catch (error) {
        alert('delete failed')
      }
    
    }


  return (
    <div>
       <form action="">
          <input
            type="text"
            name="title"
            value={book.title || ''}
            onChange={handlechange}
          />
           <textarea
            name="description"
            value={book.description || ''}
            onChange={handlechange}
          />
            <button onClick={handleupdate} >edit</button>
                        <button onClick={handledelete}>delete</button>
</form>
        </div>
  )
}

export default BookbyId
