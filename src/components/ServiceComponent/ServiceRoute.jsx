import React from 'react'
import Sidebar from '../Component/Sidebar'
import { Route,Routes } from 'react-router-dom'
import EngageRoute from './Engage/EngageRoute'
import MyDetailsRoute from './MyDetails/MyDetailsRoute'
import Home from './Home/Home'
import Teams from './Teams/Teams'
import Inbox from './Inbox/Inbox'
import Me from './Me/Me'
import MyFinance from './finances/MyFinance'
import Navbar from '../Component/Navbar'
import Org from './Org/Org'
import Chat from './ChatApp/Chat'

const ServiceRoute = () => {
  return (
    <div className='d-flex flex-wrap'>
        
       <div className='d-flex col-12'>
              <div className='col-1 text-white text-center' style={{backgroundColor:"#0A1D2C", height:'100vh', }}>
                 <Sidebar />    
              </div>
              
              <div className='col-11'style={{backgroundColor:"#ccc4c4"}}>
                <div className='' style={{backgroundColor:'',}}><Navbar/></div>
                <Routes >
                    <Route path='home/*' element={<Home/>}/>
                    <Route path="engage/*" element={<EngageRoute/>}/>
                    <Route path='mydetails/*' element ={<MyDetailsRoute/>}/>
                    <Route path='teams/*'element={<Teams/>}/>
                    <Route path="inbox/*" element ={<Inbox/>}/>
                    <Route path='user/*' element ={<Me/>}/>
                    <Route path='org/*' element={<Org/>}/>
                    <Route path='finance/*' element={<MyFinance/>}/>
                    <Route path ='chat/*' element={<Chat/>}/>
                </Routes>
              </div>
          </div>
    </div>
  )
}

export default ServiceRoute