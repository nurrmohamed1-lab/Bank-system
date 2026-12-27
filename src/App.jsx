import { useState } from 'react'
// import RegisterPage from './Pages/RegisterPage'
import Login from './Pages/Login'
import Profile from './Pages/Profile'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
    return (
        <>
            <BrowserRouter basename="/Bank-system">
                <Routes>
                    <Route path="/" element={<Login />} />
                    {/* <Route path="/register" element={<RegisterPage />} /> */}
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
