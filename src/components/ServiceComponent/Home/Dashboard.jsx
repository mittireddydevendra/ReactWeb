import React, { useEffect, useState } from 'react'

const Dashboard = () => {
  const [count,setCount] =useState(0);
  const[show,setShow]=useState(false);
  const[leave,setLeave] =useState(5)
  
  const[tab,setTab]=useState("Birthdays")
  const tabs =[
    "Birthdays",
    "Work Anniversaries",
    "New joinees"
  ];
  console.log(show,"hi")

  const employeeLeaves ={sickLeave:"3",casualLeaves:"2",workFromHome:"3"}
  
  const [leaveinfo,setLeaveinfo] =useState({})
  
  const getLeavesinfo=()=>{
    setLeaveinfo(employeeLeaves)
  }
useEffect(()=>{
getLeavesinfo()
},[])
console.log(leaveinfo,"hi leave")
  const leavesData =[
    {leaveType:"PRIVILEGE LEAVE",availbleLeaves:"10.5"},
    {leaveType:"SICK LEAVE",availbleLeaves:"7.5"},
    {leaveType:"CASUAL LEAVE",availbleLeaves:"7"},
    {leaveType:"marriage Leave",availbleLeaves:"0"},
  ]
  const employeeDetails ={EmpName:"vinay",EmpID:"360",EmpStream:"Heath"}

  const arr =[
    {moviename:"abc", hero:"aa"},
    {moviename:"bcd", hero:"aaa"},
    {moviename:"cde", hero:"haa"},
  ]

  const Birthday=[
    {name:"vinay", Date:"09-09-2026"},
    {name:"Dev", Date:"09-08-2026"},
    {name:"Rishi", Date:"21-10-2026"}
   
  ]
  const workAnnversaries=[
      "Dev",
      "Rashi"
  ]
  const joinees=[
    "srinu vasurao",
    "vinay",
    "Ajay"
  ]

function add(){
   setCount(count+1)
}
function Min(){
  setCount(count -1)
}
    
const addF=()=>{
   setCount(count+1)
}

const remove=()=>{
  setCount(count-1)
}
const showDetails=()=>{
 setShow(true)
  
}
const hideDetailes=()=>{
setShow(false)
}

console.log(tab,"hi")
  return (
    <div className=''>  
    <div className='m-4'>
      <div className='fw-bold'>Employee Details</div>
      <div>Name:{employeeDetails.EmpName}</div>
      <div>EmployeeID:{employeeDetails.EmpID}</div>
      <div>Employee Stream:{employeeDetails.EmpStream}</div>
    </div>
    <div onClick={()=>showDetails()}>show</div>

    <div onClick={()=>hideDetailes()}>hide</div>
  
      <div className='d-flex flex-col'>
      {count<10 &&<button onClick={()=>addF()}>+</button>}
        {count}
      {count>0 && <button onClick={()=>remove()}>-</button>}
      </div>

     { show && <div className="d-flex col-8 m-2 card">
        <div className="card-body bg-info rounded text-white">
          Welcome Devendra
        </div>
      </div>}

      <div className='m-2'><p>Quick Access</p></div>
       
      <div className='d-flex flex-row rounded'>

        {/*----- On Leave----- */}
        
        <div className='card m-2 p-2'style={{width:"40vh",}}>
          <div className='card-body'><p>On Leave</p></div>
          {leave > 0 ? <div>
            <div className='fw-bold'>Today Leaves</div>
            <div>
              <div>work From Home:{leaveinfo.workFromHome}</div>
              <div>Sick Leave:{leaveinfo.sickLeave}</div>
              <div>Casual Leave:{leaveinfo.casualLeaves}</div>
            </div>
            Today {leave} on leave.</div> :
            <div className=''>
            <p className='m-1 '>Everyone is working today!</p>
            <p className='m-1 text-secondary'>No one is on leave today</p>
          </div>}

        </div>

        <div className='card m-2 p-2'style={{width:"42vh",}}>
          <div className='card-body'>Praise</div>
        </div>
      </div> 

      <div className='d-flex flex-col'>
      <div className='d-flex m-2 ' >
        <div className="card p-5 shadow-sm">
          
          {/* Heading */}
          <h5 className="mb-4">Leave Balances</h5>

          <div className="row align-items-center">

            {/* Privilege Leave */}
          {leavesData.map((e)=> <div className="col-sm-3 text-center ">
              <div className="leave-circle mx-auto">
                <div className="circle-content">
                  <span>{e.availbleLeaves}</span>
                  <span>Days</span>
                </div>
              </div>

              <div className="mt-1 text-secondary">
                {e.leaveType}
              </div>
            </div>)}


            {/* Links */}
            <div className="col-sm-3">
              <div className="d-flex flex-column gap-2">
                <a href="#" className="text-decoration-none leave-link">
                  Request Leave
                </a>

                <a href="#" className="text-decoration-none leave-link">
                  View All Balances
                </a>
              </div>
            </div>
              <div>
                { 
                  arr.map((e)=><div>{e?.moviename}</div>)
                }
                </div>
          </div>
        </div>
      </div>

    { show && <div className='card'>
        <div className='card-body'>
          <div className=''>No announcements</div>
        </div>
      </div>
    }
    
      </div>
      <div className='d-flex flex-col bg-white cord'>
              {
        tabs.map((e)=>
          <div className='m-3 p-2' onClick={()=>setTab(e)}>{e}</div>
        )
      }
      </div>
     {tab=="Birthdays"&& <div className=''>
        {Birthday.map((e)=>
       <div>{e.name} {e.Date}</div>
       
        )}
      </div>}
        {
        tab=="Work Anniversaries"&& <div className=''>{workAnnversaries}</div>
        }
        {
          tab=="New joinees"&& <div>{joinees}</div>
        }
    </div>


  
  )
}

export default Dashboard