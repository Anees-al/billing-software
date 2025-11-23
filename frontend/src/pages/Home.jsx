import React from 'react'
import {useNavigate} from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    console.log(navigate)
  return (
    <div className='flex flex-row p-10'>
      <div className='flex flex-col border border-gray-300 p-10 rounded-lg border-2 bg-gray-700 cursor-pointer' onClick={()=>navigate('/createproduct')}>
          <p className='text-xl font-black text-white'>Create the product</p>
      </div>
      <div className='flex flex-col border border-gray-300 p-10 rounded-lg border-2 bg-gray-700 ml-10 cursor-pointer' onClick={()=>navigate('/billing')}>
          <p className='text-xl font-black text-white'>Make the bill</p>
      </div>
    </div>
  )
}

export default Home
