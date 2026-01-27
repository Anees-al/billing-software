import React, { useState } from 'react'
import { useServer } from '../Content'
import axios from 'axios';

const CreateProducr = () => {
  const {BASE_URL}=useServer();
  const [formdata,setFormdata]=useState({
    productName:"",
    productCode:"",
    price:"",
    discount:"",
    category:""
  })

  const handleInputChange=(e)=>{
    setFormdata({...formdata,[e.target.name]:e.target.value})
  }


  const handleSubmit=async(e)=>{
        e.preventDefault();
        try {
          const res=await axios.post(`${BASE_URL}/api/product/createproduct`,formdata);
          console.log(res.data.newProduct)

          setFormdata({
               productName:"",
    productCode:"",
    price:"",
    discount:"",
    category:""
          })
        } catch (error) {
          console.error("Axios error:", error.response?.data || error.message);
        }
  }

  return (
    <div className='flex flex-col justify-center items-center min-h-screen ' >

      <h1 className='text-4xl font-black font-gray-800 mb-6'>Create products</h1>
      <form className='flex flex-col border-2 rounded-lg border-gray-500 w-[380px] sm:w-[500px] h-[470px] p-7 gap-3' onSubmit={handleSubmit}>
          <div className='flex flex-row gap-2'>
            <label className='w-40 font-semibold'>Name of the product</label>
            <input type="text" name="productName" value={formdata.productName} onChange={handleInputChange} placeholder='enter the product'  className='p-2 border-gray-500 border rounded-lg' />
          </div>
          <div className='flex flex-row gap-2'>
            <label className='w-40 font-semibold'>Enter the product code</label>
            <input type="text" name="productCode" value={formdata.productCode} onChange={handleInputChange} placeholder='product code'  className='p-2 border-gray-500 border rounded-lg' />
          </div>
          <div className='flex flex-row gap-2'>
            <label className='w-40 font-semibold'>Enter the price</label>
            <input type="number" name="price" value={formdata.price} onChange={handleInputChange} placeholder='enter the price'  className='p-2 border-gray-500 border rounded-lg' />
          </div>
          <div className='flex flex-row gap-2'>
            <label className='w-40 font-semibold'>Discount amount</label>
            <input type="number" name="discount" value={formdata.discount} onChange={handleInputChange} placeholder='enter the discount'  className='p-2 border-gray-500 border rounded-lg' />
          </div>
          <div className="flex flex-col gap-2">
  <label className="font-medium">Category</label>

  <div className="flex items-center gap-2">
    <input
      type="radio"
      id="veg"
      name="category"
      value="veg"
      checked={formdata.category === "veg"}
      onChange={handleInputChange}
      className="w-4 h-4 cursor-pointer"
    />
    <label htmlFor="veg">Veg</label>
  </div>

  <div className="flex items-center gap-2">
    <input
      type="radio"
      id="nonveg"
      name="category"
      value="nonveg"
      onChange={handleInputChange}
      checked={formdata.category === "nonveg"}
      className="w-4 h-4 cursor-pointer"
    />
    <label htmlFor="nonveg">Non-Veg</label>
  </div>
</div>

  <button className='p-2 bg-gray-700 font-black text-white text-lg rounded-lg cursor-pointer hover:bg-gray-900'>Submit</button>

      </form>
    </div>
  )
}

export default CreateProducr
