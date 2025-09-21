import React, { useState } from 'react'

const Form = ({type,onSubmit}) => {

   const [data,setData]=useState({
    username :'',
    email :'',
    password :''
   })

   const handleChange=(e)=>{
    const {name,value}= e.target
    setData({
      ...data,
      [name] : value

    })
   }
   const handleSubmit=(e)=>{
    e.preventDefault()
    onSubmit(data)
   

   }
  return (
   <div>
  <div className="max-w-lg mx-auto  bg-white dark:bg-gray-800 rounded-lg shadow-md px-8 py-10 flex flex-col items-center">
    <h1 className="text-xl font-bold text-center text-gray-700 dark:text-gray-200 mb-8">{type} your account </h1>
    <form onSubmit={handleSubmit}className="w-full flex flex-col gap-4">

       {type==="Register" &&(
         <div className="flex items-start flex-col justify-start">
        <label htmlFor="username" className="text-sm text-gray-700 dark:text-gray-200 mr-2">Username:</label>
        <input type="text" id="username" name="username" className="w-full px-3 dark:text-gray-200 dark:bg-gray-900 py-2 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500" onChange={handleChange} required/>
      </div>
       )}
      
      <div className="flex items-start flex-col justify-start">
        <label htmlFor="email" className="text-sm text-gray-700 dark:text-gray-200 mr-2">Email:</label>
        <input type="email" id="email" name="email" className="w-full px-3 dark:text-gray-200 dark:bg-gray-900 py-2 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500" onChange={handleChange} required/>
      </div>
     
       <div className="flex items-start flex-col justify-start">
        <label htmlFor="password" className="text-sm text-gray-700 dark:text-gray-200 mr-2">Password:</label>
        <input type="password" id="password" name="password" className="w-full px-3 dark:text-gray-200 dark:bg-gray-900 py-2 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500" onChange={handleChange} required/>
      </div>
      <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md shadow-sm" required>{type}</button>
    </form>
    <div className="mt-4 text-center">
      <span className="text-sm text-gray-500 dark:text-gray-300">Already have an account? </span>
      <a href="#" className="text-blue-500 hover:text-blue-600">Login</a>
    </div>
  </div>
</div>

  )
}

export default Form
