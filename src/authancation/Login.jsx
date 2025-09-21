import React from 'react'
import Layout from '../Component /layoute/Layout'
import Form from './form/Form'
import axios from 'axios'
import { baseUrl } from '../config'
import { useNavigate } from 'react-router-dom'

const Login = ({type , onSubmit}) => {
  const navigate=useNavigate()
 
  const handleLogin=async(data)=>{
     const response = await axios.post(baseUrl + '/login',data)
     if(response.status===200){
      localStorage.setItem('token',response.data.token)
      navigate('/')

      alert("Login success")
      
     }else{

      alert("login failed")
     }
  
    }
  return (
    <Layout>
      <Form type='Login' onSubmit={handleLogin}/>
    </Layout>
  )
}

export default Login
