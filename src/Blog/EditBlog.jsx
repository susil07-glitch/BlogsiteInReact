import React from 'react'
import Layout from '../Component /layoute/Layout'
import AddPage from './component/add/AddPage'
import axios from 'axios'
import { baseUrl } from '../config'
import { useNavigate, useParams } from 'react-router-dom'

const EditBlog = () => {
  const navigate=useNavigate()

  const handleEditblog=async(data)=>{
    useParams(id)
    try {
      const response= await axios.patch(`${baseUrl}/blog/${id}`,data,
      {
        headers: {
          'Authorization':localStorage.getItem('token')
          
        }
      }
    )
    if (response.status===200){
      alert("Blog edited successful")
      navigate('/')



    }else{
      alert("Failed to Edit blog ")
    }
    } catch (error) {
      alert(error?.response?.data?.message)
    }
  }
  return (
    <Layout>
       <AddPage type='Edit' onAdd={handleEditblog} />
    </Layout>
    
  )
}

export default EditBlog
