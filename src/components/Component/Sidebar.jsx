import React from 'react'
import {
  FiHome,
  FiUser,
  FiInbox,
  FiUsers,
  FiDollarSign,
  FiBriefcase,
  FiMessageCircle
} from "react-icons/fi";
import { FcSms } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate =useNavigate();
    const sidemenu = [
        {
            lable:"Home",
            path:"/v/home",
            icon:<FiHome />
        },
        {
            lable:"Me",
            path:"/v/user",
            icon:<FiUser/>
        },
        {
            lable:"Inbox",
            path:"/v/inbox",
            icon:<FiInbox/>
        },
        {
            lable:"My Teams",
            path:"/v/teams",
            icon:<FiUsers/>
        },
        {
            lable:"My Finances",
            path:"/v/finance",
            icon:<FiDollarSign/>
        },
        {
            lable:"Org",
            path:"/v/org",
            icon:<FiBriefcase/>
        },
        {
            lable:"Engage",
            path:"/v/engage",
            icon:<FiMessageCircle/>
        },
        {
            lable:"Mydetails",
            path:"/v/mydetails/personalInfo",
            icon:<FiUser/>
        },
        {
            lable:"Chat",
            path:"/v/chat",
            icon:<FcSms />
        },
           
    ]

  return (
    <div className=' col-12 d-flex flex-column align-items-center justify-content-center' style={{backgroundColor:"#0A1D2C", height:'100vh', width:"22vh",text:"center"}}>  
        {sidemenu.map((e)=>(
            <div className=' menuIcon text-center d-flex flex-column align-items-center justify-content-center col-12' onClick={()=>navigate(e.path)} style={{ cursor: "pointer"}}>
            <h5>{e.icon}</h5>
            <span className=''>{e.lable}</span>
        </div>

      )  )}
      
   </div>
  )
}

export default Sidebar