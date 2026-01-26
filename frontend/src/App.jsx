import React from 'react'
import Home from './pages/Home'
import Nav from './components/Nav'
import { Routes,Route } from 'react-router-dom'
import CreateProducr from './pages/CreateProducr'
import Billing from './pages/Billing'
import PrintedBill from './pages/PrintedBill'

const App = () => {
  return (
    
  <div >
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/createproduct' element={<CreateProducr/>}/>
        <Route path='/billing' element={<Billing/>}/>
        <Route path='/printedbill' element={<PrintedBill/>}/>
      </Routes>


      
    </div>

    
     )
}

export default App
