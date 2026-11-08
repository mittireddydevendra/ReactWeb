import React from 'react'
import { useNavigate } from 'react-router-dom'

const EducationDetails = () => {
    const navigate =useNavigate()
  return (
    <div>EducationDetails
        <div>
            <button onClick={()=>navigate(-1)}>Back</button>
        </div>
    </div>
  )
}

export default EducationDetails 

