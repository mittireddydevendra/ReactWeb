import React from 'react'
import { useNavigate } from 'react-router-dom'

const ForgetPassword = () => {
    const navigate = useNavigate();
  return (
    <div>
        <div>
            forgetpassword
        </div>
        <div onClick={()=>navigate("/")} className='loginbutton'>
            go to login page
        </div>
    </div>
  )
}

export default ForgetPassword