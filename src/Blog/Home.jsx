import React, { useEffect, useState } from 'react'
import Layout from '../Component /layoute/Layout';
import Card from './component/card/Card';
import axios from 'axios';
import { baseUrl } from '../config';



const Home = () => {
  const [Blogs,setBlog]=useState([])
    const fetchBlog=async()=>{
     const response= await axios.get(`${baseUrl}/blog`,Blogs)
     if(response.status===200){
      setBlog(response.data.data)
     }else{
      alert("something went wrong")
     }
    }
 useEffect(()=>{
  fetchBlog()
     },[])


  return (
    <Layout>
      {
      Blogs.length>0&& Blogs.map((blog)=>{
        return(
          <div className='flex flex-wrap justify-center'>
             <Card blog={blog}/>
          </div>

       

        )
    

      })
}

   </Layout>

);
};

export default Home
