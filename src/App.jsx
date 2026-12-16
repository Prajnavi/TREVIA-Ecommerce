import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import PageNotFound from './Components/PageNotFound'
import ForgetPassword from './Pages/ForgetPassword'
import AdminProtal from './Components/Admin/AdminProtal'
import UsersPortal from './Components/Users/UsersPortal'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<LandingPage />} path='/' />
        <Route element={<AdminProtal /> } path='/adminportal/*'/>
        <Route element={<UsersPortal /> } path='/usersportal/*'/>


        <Route element = {<PageNotFound/>} path='/*'/>
        <Route element = {<ForgetPassword/>} path ='/forget'/>
      </Routes>
    </>
  )
}

export default App