import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Billing = () => {
    const [products,setproducts]=useState([]);
    const [cart,setCart]=useState([]);
    const [qty, setQty] = useState({});
    const navigate=useNavigate();



    



    const totalPrice = cart.reduce(
  (acc, item) => acc + (item.price - item.discount),
  0
);


const totalwithgst=Math.floor(totalPrice*0.03)

    

    useEffect(()=>{
      const fetchproducts=async()=>{
        try {
            const res=await axios.get('http://localhost:5000/api/product/allproducts');
            setproducts(res.data.products);
            console.log(res.data.products)
        } catch (error) {
            alert(error)
        }
      }

      fetchproducts()
    },[])


    const handleAdd = (item) => {
  const quantity = qty[item._id] || 1; // default = 1

  const itemsToAdd = Array(quantity).fill(item);

  setCart((prev) => [...prev, ...itemsToAdd]);
};

  return (
    <div className='flex flex-row p-10'>
        <div className='flex flex-col p-10 w-3/4'>
      {products.map((product,index)=>(
        <div key={index} className='flex flex-row border border-black px-2 py-4  '>
        <p className='w-40'>{product.productName}</p>
        <p className='w-40 ml-2'>code:{product.productCode}</p>
        <p className='w-40 ml-2'>price:{product.price}</p>
        <p className='w-40 ml-2'>discount:{product.discount}</p>
        <input type="number" name="" id="" defaultValue={1}  className='px-5 py-1 border border-gray-600 w-20 ml-10' onChange={(e)=>setQty({...qty,[product._id]:Number(e.target.value)})}/>
       
        {product.category==='veg'?<p className='px-4 py-1 bg-green-700 text-semibold text-lg text-white rounded-lg w-40 ml-2'>Veg</p>:<p className='px-4 py-1 bg-red-500 text-semibold text-lg text-white rounded-lg w-40 ml-2'>non-veg</p>}
         <p className='px-6 py-1 text-white font-semibold bg-black rounded-lg ml-10 cursor-pointer' onClick={()=>handleAdd(product)}>add</p>
        </div>
      ))}


      
    </div>

   

    <div className='flex flex-col w-/4 p-10 '>
    <ol  className='list-decimal ml-4'>
     {

        cart.map((product,index)=>(
            
                <div key={index} className='flex flex-row gap-5  border border-gray-600 px-2 py-1'> <p className=' '>{product.productName}</p>
                <p>{product.price}</p>
                <p>{product.discount}</p>
                <p>prize after discount:{product.price-product.discount}</p>
                
                </div>
            
        ))
     }
     </ol>
      <div className='flex flex-col mt-10 w-[300px]'>
       <p>Total price: {totalPrice}</p>
     <p>Total gst price: {totalwithgst}</p>
     <p >Total price: {totalPrice} + 3% = {totalPrice+totalwithgst}</p>
      </div>



      <button className='p-2 bg-black font-black text-white rounded-xl mt-6 cursor-pointer' onClick={()=>navigate('/printedbill',{state:{cart,totalPrice,gst:totalwithgst,totalPrice,grandTotal:totalwithgst+totalPrice}})}>Print Bill</button>
     
      
    </div>
    </div>
    
  )
}

export default Billing
