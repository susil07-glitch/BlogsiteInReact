import React, { useState } from 'react'

const AddPage = ({type,onAdd}) => {
  const [data,setData]=useState({
    title:'',
    category:'',
    description:'',
    image:'',
   subtitle:''
  })

  const handleChange=(e)=>{
    const {name,value}=e.target 
    setData({
      ...data,
      [name]:name==='image'?e.target.files[0]:value
    })
  }
  const handleSubmit=(e)=>{
    e.preventDefault()
    onAdd(data)

  }
  return (
    <div>
      <div className="container mx-auto p-4">
    {/* Page Title */}
    <h1 className="text-3xl font-bold text-[black] mb-6"> 
      {type==='Edit' ? 'Edit Blog ': 'Create Blog '}
    </h1>
    <form  onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
      {/* Title */}
      <div className="p-2">
        <input type="text" id="title" name="title" placeholder="Title of the Blogs " className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2" style={{backgroundColor: '#f6f6f6'}} onChange={handleChange} />
      </div>
      {/* Category */}
      <div className="p-2">
        <select id="category" name="category" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2" style={{backgroundColor: '#f6f6f6'}} onChange={handleChange} >
          <option value>Select a category</option>
          <option>Music</option>
          <option>Sports</option>
          <option>Arts</option>
          <option>Technology</option>
        </select>
      </div>
      {/* Description and Image Upload */}
      <div className="p-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Description */}
        <div>
          <textarea id="description" name="description" rows={3} placeholder="Blog Description" className="block w-full h-48 rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2" style={{backgroundColor: '#f6f6f6'}} defaultValue={""} onChange={handleChange}  />
        </div>
        {/* Image Upload */}
        <div>
          <label htmlFor="image-upload" className="block w-full h-48 border-2 border-dashed border-gray-300 rounded-md cursor-pointer flex flex-col items-center justify-center bg-[#f6f6f6] hover:bg-gray-50">
            <div className="text-center">
              <div className="mb-2">
                <button type="button" className="bg-[#8c0327] hover:bg-[#6b0220] text-white rounded-full py-2 px-4">Select the related photo</button>
              </div>
              <p className="text-gray-500">or drag photo here</p>
              <p className="text-gray-500 text-sm mt-1">PNG, JPG, SVG</p>
            </div>
          </label>
          <input id="image-upload" name="image" type="file" accept="image/*" className="sr-only" onChange={handleChange} />
        </div>
      </div>
      {/*subtitle */}
      <div className="p-2">
        <input type="text" id="title" name="subtitle" placeholder="susbtitle " className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2" style={{backgroundColor: '#f6f6f6'}} onChange={handleChange} />
      </div>
      
      
     
        
        
      {/* Registration Button */}
      <div className="col-span-full mt-6 p-2">
        <button onClick={handleSubmit} type="submit" className="block w-full bg-[#8c0327] hover:bg-[#6b0220] text-white font-bold py-3 px-4 rounded-full">
          {type==='Edit' ? 'Submit' : 'Add Blog '}
        </button>
      </div>
    </form>
  </div>
    </div>
  )
}

export default AddPage
