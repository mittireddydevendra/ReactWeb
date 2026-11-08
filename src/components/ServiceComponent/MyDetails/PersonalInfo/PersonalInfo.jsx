import React from 'react'
import { useNavigate } from 'react-router-dom'

const PersonalInfo = () => {
    const navigate =useNavigate()
  return (
    <div>
        PersonalInfo
        <div onClick={()=>navigate("/v/mydetails/educationDetails")}>
            Go to Education 
        </div>
    </div>
  )
}

export default PersonalInfo