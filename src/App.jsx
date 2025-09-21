import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Blog/Home'
import Login from './authancation/Login'
import Register from './authancation/Register'
import AddBlog from './Blog/AddBlog'
import EditBlog from './Blog/EditBlog'
import SingleBlog from './Blog/SingleBlog'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/blog/add" element={<AddBlog />} />
          <Route path="/blog/edit" element={<EditBlog />} />
          <Route path ="/blog/:id" element={<SingleBlog/>}/>       
      </Routes>
    </BrowserRouter>
  )
}

export default App