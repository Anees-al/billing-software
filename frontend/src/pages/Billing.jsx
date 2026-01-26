import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useServer } from '../Content';

const Billing = () => {
  const [products, setproducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [qty, setQty] = useState({});
  const navigate = useNavigate();
  const {BASE_URL} = useServer();

  const totalPrice = cart.reduce((acc, item) => acc + (item.price - item.discount), 0);
  const totalwithgst = Math.floor(totalPrice * 0.03);

  useEffect(() => {
    const fetchproducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/product/allproducts`);
        setproducts(res.data.products);
      } catch (error) {
        alert("Check your server connection: " + error);
      }
    };
    fetchproducts();
  }, []);

  const handleAdd = (item) => {
    const quantity = qty[item._id] || 1;
    const itemsToAdd = Array(quantity).fill(item);
    setCart((prev) => [...prev, ...itemsToAdd]);
  };

  return (
    // Container: Stack vertically on mobile (col), Row on Desktop (lg:flex-row)
    <div className='flex flex-col lg:flex-row min-h-screen bg-gray-50'>
      
      {/* LEFT: Product List Section */}
      <div className='w-full lg:w-2/3 p-4 md:p-8'>
        <h2 className='text-2xl font-bold mb-6'>Select Products</h2>
        
        {/* Scrollable area for products on desktop */}
        <div className='grid grid-cols-1 gap-4 max-h-[80vh] overflow-y-auto pr-2'>
          {products.map((product, index) => (
            <div key={index} className='flex flex-col sm:flex-row items-start sm:items-center bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow gap-4'>
              
              <div className='flex-1'>
                <p className='font-bold text-lg text-gray-800'>{product.productName}</p>
                <p className='text-sm text-gray-500'>Code: {product.productCode}</p>
              </div>

              <div className='grid grid-cols-2 sm:flex sm:flex-row gap-4 items-center'>
                <div className='text-sm'>
                  <p className='text-gray-400 line-through'>₹{product.price}</p>
                  <p className='font-semibold text-green-600'>₹{product.price - product.discount}</p>
                </div>

                <input 
                  type="number" 
                  min="1"
                  defaultValue={1} 
                  className='w-16 border border-gray-300 rounded px-2 py-1'
                  onChange={(e) => setQty({ ...qty, [product._id]: Number(e.target.value) })}
                />

                <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${product.category === 'veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.category}
                </span>

                <button 
                  className='bg-black text-white px-5 py-2 rounded-lg font-medium active:scale-95 transition-transform'
                  onClick={() => handleAdd(product)}
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Cart & Billing Summary */}
      <div className='w-full lg:w-1/3 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 p-6 md:p-10 shadow-2xl'>
        <h2 className='text-2xl font-bold mb-6'>Current Order</h2>
        
        <div className='space-y-3 max-h-[40vh] overflow-y-auto mb-6'>
          {cart.length === 0 && <p className='text-gray-400 text-center italic'>No items added yet</p>}
          {cart.map((item, index) => (
            <div key={index} className='flex justify-between items-center text-sm border-b pb-2'>
              <span>{item.productName}</span>
              <span className='font-medium text-gray-700'>₹{item.price - item.discount}</span>
            </div>
          ))}
        </div>

        <div className='border-t pt-4 space-y-2'>
          <div className='flex justify-between text-gray-600'>
            <span>Subtotal:</span>
            <span>₹{totalPrice}</span>
          </div>
          <div className='flex justify-between text-gray-600 text-sm'>
            <span>GST (3%):</span>
            <span>₹{totalwithgst}</span>
          </div>
          <div className='flex justify-between text-xl font-black mt-4 border-t pt-4'>
            <span>Total:</span>
            <span>₹{totalPrice + totalwithgst}</span>
          </div>
        </div>

        <button 
          className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-8 shadow-lg shadow-blue-200 transition-colors'
          onClick={() => navigate('/printedbill', { 
            state: { 
              cart, 
              totalPrice, 
              gst: totalwithgst, 
              grandTotal: totalwithgst + totalPrice 
            } 
          })}
        >
          Generate Invoice
        </button>
      </div>
    </div>
  );
};

export default Billing;