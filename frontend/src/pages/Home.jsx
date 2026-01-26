import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useServer } from '../Content';

const Home = () => {
  const navigate = useNavigate();
  const {BASE_URL}=useServer();

  console.log(BASE_URL)

  return (
    // changed flex-row to flex-col (mobile) and md:flex-row (tablet/desktop)
    <div className='flex flex-col md:flex-row gap-6 p-6 md:p-10 justify-center items-center min-h-[80vh]'>
      
      {/* Create Product Card */}
      <div 
        className='w-full md:w-80 flex flex-col items-center justify-center border-2 border-gray-300 p-12 rounded-2xl bg-gray-800 shadow-xl cursor-pointer hover:bg-gray-700 hover:scale-105 transition-all duration-300' 
        onClick={() => navigate('/createproduct')}
      >
        {/* Added a simple icon placeholder for better UI */}
        <div className='bg-blue-500 p-4 rounded-full mb-4'>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
           </svg>
        </div>
        <p className='text-xl md:text-2xl font-black text-white text-center'>Create Product</p>
      </div>

      {/* Billing Card */}
      <div 
        className='w-full md:w-80 flex flex-col items-center justify-center border-2 border-gray-300 p-12 rounded-2xl bg-gray-800 shadow-xl cursor-pointer hover:bg-gray-700 hover:scale-105 transition-all duration-300' 
        onClick={() => navigate('/billing')}
      >
        <div className='bg-green-500 p-4 rounded-full mb-4'>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
           </svg>
        </div>
        <p className='text-xl md:text-2xl font-black text-white text-center'>Make Bill</p>
      </div>

    </div>
  )
}

export default Home