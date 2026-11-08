import React, { useState } from 'react'
import { Routes,Route, useNavigate } from 'react-router-dom'
import Dashboard from "./Dashboard"
import Welcome from "./Welcome"

const Home = () => {
  const navigate=useNavigate()
  const[show,setShow] =useState(false);
  const showDetails=()=>{
    setShow()
  }
  return (
    <div>
      <div className='d-flex flex-row' style={{backgroundColor:"#a3bdcf",gap:30, boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)", }}>
        <div style={{cursor:"pointer", color: location.pathname==="/v/home/dashboard" ? "#edf7f0":"black"}} onClick={()=>navigate("/v/home/dashboard")}>DASHBOARD</div>
        <div style={{cursor:"pointer", color: location.pathname==="/v/home/welcome"? "#edf7f0" : "black"}} onClick={()=>navigate("/v/home/welcome")}>WELCOME</div>
      </div>

       <Routes>
          <Route path='dashboard' element={<Dashboard />}/>
          <Route path='welcome' element={<Welcome />} />
        </Routes>
    </div>
  )
}

export default Home
