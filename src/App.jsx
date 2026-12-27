import { useState } from 'react'
import Login from './Pages/Login'
import Profile from './Pages/Profile'
import ForgetPassword from './Pages/ForgetPassword'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
    return (
        <>
            <BrowserRouter basename="/Bank-system">
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route
  path="/ForgetPassword"
  element={<ForgetPassword />}
/>
                    <Route path="/profile" element={<Profile />} />
                    
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
