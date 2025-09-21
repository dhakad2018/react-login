import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login'
import Admindashboard from './admin/Admindashboard'
import Userdashboard from './user/Userdashboard'
import Createmasterroom from './admin/Createmasterroom'
import Roombooking from './user/RoomBooking'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login"/>} />
        <Route path="/login" Component={Login} />
        <Route path="/admin/dashboard" Component={Admindashboard} />
        <Route path="/admin/masterroom" Component={Createmasterroom} />
         <Route path="/user/bookroom/:id" Component={Roombooking} />
        <Route path="/user/dashboard" element={<Userdashboard />} />
      </Routes>
    </Router>
  )
}

export default App
