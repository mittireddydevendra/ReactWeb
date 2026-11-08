import React from 'react'
import { useNavigate } from 'react-router-dom'

const ChangePassword = () => {
    const navigate = useNavigate();
  return (
    <div className=''>
        <div>
            Change password
        </div >
        <div onClick={()=>navigate("/")} className='loginbutton'className="loginbutton">go to login </div>
        <div onClick={()=>navigate("/ForgetPassword")} className='forgetbutton'>go to forgetpassword</div>
    </div>
  )
}

export default ChangePassword