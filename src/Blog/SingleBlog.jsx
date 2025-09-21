import React, { useEffect, useState } from 'react'
import Layout from '../Component /layoute/Layout'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { baseUrl } from '../config';

const SingleBlog = () => {
  const navigate=useNavigate()
  const {id}=useParams()
  const [blog,setBlog]=useState({})
  const fetchBlog= async()=>{
    const response= await axios.get(`${baseUrl}/blog/${id}`)
    if(response.status===200){
     setBlog(response.data.data)

    }else{
      alert("something went wrong ")
    }
  }
  useEffect(()=>{
    fetchBlog()
  },[])

const deleteBlog= async()=>{
  try {
    
    const response= await axios.delete(`${baseUrl}/blog/${id}`,{
      headers  : { 
        'Authorization':localStorage.getItem('token')
      }
    })
    if(response.status===200){
      navigate('/')
      alert("Blog deleted successful !")
    }else{
      alert("failes to delete")
    }
  } catch (error) {
    alert(error?.response?.data?.message)
    if(error.response.data.message==='please login'){
      navigate('/login')
    }
   if(error.response.data.message==='you arenot the author'){
      navigate('/register')
    }
    
  }
}
  const handleChange=()=>{
    deleteBlog()
  }
  return (
   <Layout>
    <section className="relative bg-gradient-to-r from-violet-50 to-orange-50">
  {/* BG Image */}
  {/* <img src="https://plus.unsplash.com/premium_photo-1683121696175-d05600fefb85?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" class="absolute -z-10 inline-block h-full w-full object-cover opacity-75" /> */}
  {/* Container */}
  <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-24 lg:py-32">
    {/* Component */}
    <div className="grid grid-cols-1 items-center gap-8 sm:gap-20 lg:grid-cols-2">
      {/* Heading Content */}
      <div className="max-w-[720px]">
        <h1 className="mb-3 pb-4 text-4xl font-bold text-green-700 md:text-6xl">{blog?.title}</h1>
        <div>
             <h2>Category:{blog?.category}</h2>
        </div>
        <div>
            <h2>Subtitle:{blog?.subtitle}</h2>
        </div>
        <p className="mb-6 max-w-[528px] text-xl md:mb-10">
         {blog?.description}
         </p> 
        <div className="flex items-center">
         <a href='/blog/edit'><button className="] mr-5 inline-block rounded-full bg-[#c9fd02] px-6 py-4 text-center font-bold text-black transition hover:border-black hover:bg-white md:mr-6 lg:mr-8">
          Edit        
        </button>
        </a>
        
          <button className="flex max-w-full flex-row rounded-full border border-solid border-[#636262] px-6 py-4 font-bold" onClick={handleChange}>
            Delete
          </button>
        </div>
      </div>
      {/* Image Div */}
      <div>
        <img src={blog.imageUrl} alt="blog photo " className=" rounded-2xl "/>
      </div>
    </div>
  </div>
</section>

      
   </Layout>
  )
}

export default SingleBlog
