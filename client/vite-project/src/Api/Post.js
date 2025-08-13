import axios from 'axios'
    const BASE_URL = "http://localhost:5000/books"


export const createpost = async(postdata)=>{
const res= await axios.post(`${BASE_URL}/create`,postdata)
return res.data
}

export const getpost = async()=>{
    const res = await axios.get(`${BASE_URL}/getbooks`)
    return res.data
}

export const getid = async(id)=>{
    const res = await axios.get(`${BASE_URL}/bookid/${id}`)
    return res.data
}

export const updatebook = async(id,updateddata)=>{
    const res = await axios.put(`${BASE_URL}/update/${id}`,updateddata)
    return res.data
}

export const deletebook = async(id,deletedata)=>{
    const res = await axios.delete(`${BASE_URL}/delete/${id}`,deletedata)
    return res.data
}