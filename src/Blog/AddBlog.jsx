import React from 'react'
import Layout from '../Component /layoute/Layout'
import AddPage from './component/add/AddPage'
import axios from 'axios'
import { baseUrl } from '../config'
import { useNavigate } from 'react-router-dom'

const AddBlog = () => {
  const navigate=useNavigate()
  const handleAddblog=async(data)=>{
    try {
      const response= await axios.post(`${baseUrl}/blog`,data,{
        headers:{
        "Content-type" : "multipart/form-data",
        "Authorization" : localStorage.getItem('token')
        }
      })
    if (response.status===201){
      navigate('/')
      alert("Blog Add successful ")

    }
    } catch (error) {
      navigate("/login")
      alert("something went wrong")
      
    }


  }
  return (
    <Layout>
        <AddPage type='create' onAdd={handleAddblog} />
    </Layout>
  )
}

export default AddBlog
