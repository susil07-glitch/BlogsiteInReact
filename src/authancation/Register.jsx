import React from 'react'
import Layout from '../Component /layoute/Layout'
import Form from './form/Form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { baseUrl } from '../config'

const Register = ({type,onSubmit}) => {
  const navigate=useNavigate()
  const handleRegister=async(data)=>{
   try {
    
    const response=await axios.post(`${baseUrl}/register`,data)
   if(response.status===201){
    navigate("/login")
    alert("Register success!")
   }else{
    alert("register failed")
   }
   } catch (error) {
    alert(error?.response?.data?.message)
    
   }
  }
  return (
    <Layout>
      <Form type='Register' onSubmit={handleRegister}/>
    </Layout>
  )
}

export default Register
