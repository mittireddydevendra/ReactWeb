import React from 'react'
import { Route,Routes } from 'react-router-dom'
import PersonalInfo from './PersonalInfo/PersonalInfo'
import EducationDetails from './EducationDetails/EducationDetails'


const MyDetailsRoute = () => {
    
  return (
   <Routes>
    <Route path="personalInfo" element={<PersonalInfo/>}/>
    <Route path ="educationDetails" element={<EducationDetails/>}/>
   </Routes>
  )
}

export default MyDetailsRoute 