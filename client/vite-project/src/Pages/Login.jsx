import React from 'react'
import { useState } from 'react'
import { loginUser } from '../Api/Auth'

const Login = () => {
    const [form,setForm] = useState({
        email:"",
        password:""
    })

    const handleChange = (e) =>{
        setForm({...form,[e.target.name]: e.target.value})
    }

    const handleLogin = async (e) =>{
        e.preventDefault()
        const res =await loginUser(form)
        alert(res.message || res.msg)
    }
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input name="email" placeholder='Email' onChange={handleChange} />
        <input name="password" type='password' placeholder='password' onChange={handleChange}/>
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
