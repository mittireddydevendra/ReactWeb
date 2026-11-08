import React from 'react'
import { useNavigate } from 'react-router-dom'
import backgroundImage from '../../../public/lovebird.jpg'

const Login = () => {
    const navigate =useNavigate(); 
  return (
    <div className='row col-12 justify-content-between' style={{height:'100vh'}}>
      
      <div className='col-md-6 col-12 justify-content-center'>
        <img src={backgroundImage} style={{width: "100%", height:"100vh", objectFit: "cover",}}/>
      </div>
      
      <div className='col-md-6 col-12 d-flex flex-column justify-content-center align-items-center'>
        <div className='p-4 mt-2 '>
          <i className='fw-bold fs-3'>Lovebirds</i>
        </div>
       <div className='p-3 col-8 rounded' >
         <div className='text-center mb-3'> Welcome to Lovebirds </div>
        
        <div className=' mt-3'>
          <lable>User name or Email</lable>
          <input type='text' placeholder='Enter your User name or Email' className='form-control' />
        </div>

        <div className='mt-3'>
          <lable>Password</lable>
          <input type='password' placeholder='Enter your Password' className='form-control'/>
        </div>

        <div className='text-end mt-1' style={{cursor:'pointer'}}>
          <p onClick={()=>navigate("/forgetpassword")}>Forget password?</p>
        </div>
        <div className='text-center'>
          <div className=' p-1 bg-primary text-white rounded' style={{cursor:"pointer"}} onClick={()=>navigate("/v")}>Login</div>
        </div>
       

       </div>
      </div>
    </div>
  )
}

export default Login