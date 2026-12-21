
import './App.css'
import Login from './components/Auth/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ForgetPassword from './components/Auth/ForgetPassword'
import ChangePassword from './components/Auth/ChangePassword'
import ServiceRoute from './components/ServiceComponent/ServiceRoute'
import Sidebar from './components/Component/Sidebar'
import Navbar from './components/Component/Navbar'
import Chat from './components/ServiceComponent/ChatApp/Chat'
function App() {

  return (
    
      <div className='app'>
        <Router>
          <Routes>
            
            {/* <Route path='*' element={<Login/>}/> */}
            <Route path='forgetpassword' element={<ForgetPassword/>}/>
            <Route path='/' element={<Login/>}/>
            <Route path='changePassword' element={<ChangePassword/>}/>
            <Route path='v/*' element={<ServiceRoute/>}/>
            <Route path='chat/' element={<Chat/>}/>
            {/* <Route path='navbar' element={<Navbar/>}/> */}
          </Routes>
        </Router>
      </div>
    
  )
}

export default App
