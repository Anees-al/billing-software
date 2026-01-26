import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";



const groupCartItems = (cart) => {
  const grouped = {};

  cart.forEach((item) => {
    if (!grouped[item._id]) {
      grouped[item._id] = { ...item, quantity: 1 };
    } else {
      grouped[item._id].quantity += 1;
    }
  });

  return Object.values(grouped);
};

const PrintedBill = () => {
    const {state}=useLocation();
    const { cart, totalPrice, gst, grandTotal } = state || {};


    const groupedItems = groupCartItems(cart);



    useEffect(() => {
    setTimeout(() => {
      window.print();
    }, 500);
  }, []);


  if (!cart) return <p>No bill data found.</p>;
  return (
    <div className="flex flex-col justify-center">

    
        <div className="p-10 w-[300px] sm:w-[500px] mx-auto border border-black mt-10 mb-10 ">
            <h1 className="text-2xl font-bold mb-1 text-center">Elite restaurants</h1>
            <p className="text-sxs font-semibold text-center mb-4">phone:894567388,8967485003</p>
      <h1 className="text-xl font-bold mb-4 text-center">Billing Receipt</h1>

      <table className="w-full text-left border-b">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Net</th>
            <th>qty</th>
            <th>total</th>
          </tr>
        </thead>
        <tbody>
          {groupedItems.map((item, i) => (
            <tr key={i} className="border-b">
              <td>{item.productName}</td>
              <td>{item.price}</td>
              <td>{item.discount}</td>
              <td>{item.price - item.discount}</td>
              <td>x{item.quantity}</td>
              <td>{(item.price - item.discount) * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-5 text-lg">
        <p>Total: ₹{totalPrice}</p>
        <p>GST (3%): ₹{gst}</p>
        <p className="font-bold">Grand Total: ₹{grandTotal}</p>
      </div>

      <p className="text-center mt-5 text-sm">
        Thank you for shopping with us!
      </p>
    </div>


    <button className="px-6 py-2 bg-black font-black text-white mx-auto justify-center mt-10 rounded-lg">Print bill</button>
    </div>
  )
}

export default PrintedBill
