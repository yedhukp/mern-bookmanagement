import React from 'react'
import { useState } from 'react'
import { registrUser } from '../Api/Auth'
import { useNavigate } from 'react-router-dom'
const Register = () => {
    const [form, setForm] = useState({
        name:"",
        email:"",
        password:"",
        number: ""
    })
const navigate =   useNavigate()

    const handleChange = (e)=>{
        setForm({...form,[e.target.name]: e.target.value})
    }

    const handleRegister = async(e)=>{
        e.preventDefault()
         await registrUser(form)
        navigate('/')
    }
  return (
    <div>
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
      <input name="name" placeholder='name' onChange={handleChange} />
      <input name="email" placeholder='Email' onChange={handleChange} />
      <input name="password" type='password' placeholder='password' onChange={handleChange} />
      <input name="number" placeholder='number' onChange={handleChange} />
      <button type='submit'>Register</button>
      </form>
    </div>
  )
}

export default Register
