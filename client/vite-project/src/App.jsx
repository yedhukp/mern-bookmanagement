import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from './Pages/Register'
import Login from './Pages/Login'
import {Route,Router,Routes} from 'react-router-dom'
import HomePage from './components/HomePage'
import ContactPage from './components/contactPage'
import Nevbar from './components/nevbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Images from './Pages/Images'
import AddPost from './components/AddPost'
import Getbook from './components/Getbook'
import BookbyId from './components/BookbyId'
import Updatebook from './components/Updatebook'
function App() {
  

  return (
    
    
      
    <Routes> 
      {/* <Register/>
      <Login/> */}
<Route path='/' element={<Nevbar/>}/>
<Route path='/' element={<HomePage/>}/>

<Route path='/register' element={<Register/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/contactpage' element={<ContactPage/>}/>
<Route path='/home' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/images' element={<Images/>}/>
<Route path='/create' element={<AddPost/>}/>
<Route path='/getbooks' element={<Getbook />}/>
<Route path='/bookid/:id' element={<BookbyId />}/>
<Route path='/bookid/:id' element={<Updatebook />}/>


    </Routes>
   
  )
}

export default App
