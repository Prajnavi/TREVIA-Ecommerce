import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AdminLogin = () => {
  let [formData, setFormData] = useState({email:"", password:""})
  // let [errMsg, setErrMsg] = useState("")
  const navigate =  useNavigate("")

  let handleInput =(e)=>{
    let key = e.target.name
    let val = e.target.value
    setFormData({
      ...formData, [key] : val
  })

  }
  let handleSubmit = (e)=>{
    e.preventDefault()
    let input = e.target

    let errorBorder = '2px solid red'
    let noterrorBorder = '2px solid #E5E0D6'

    let {email, password} = formData

    let credentials ={
      admin_email : 'admin@gmail.com',
      admin_password : 'admin@123'
    }

    let {admin_email, admin_password} = credentials

    if (email===admin_email){
      // setErrMsg("")
      input[0].style.border = noterrorBorder
      if (password===admin_password){
        // setErrMsg("")
        input[1].style.border = noterrorBorder
        // alert('welcome')
        setFormData({email:"", password:""})
        toast.success(`Successfully Logged In`)
        navigate('/adminportal')

      } else {
        input[1].style.border = errorBorder
        // alert('password incorrect')
        toast.error(`Incorrect Password`)
        // setErrMsg("Invalid Password")
      }
    } else {
      input[0].style.border = errorBorder
      // alert('Invalid Email')
      toast.error(`Incorrect Email`)
      // setErrMsg("Invalid Email")
    }
  }

  return (
    <>
        <form action="" onSubmit={handleSubmit}>
          <label htmlFor="email">Email : </label>
            <input 
              type="email" 
              onChange={handleInput}
              name='email'
              value={formData.email}
              placeholder='Email Address' 
            />
            <label htmlFor="password">Password :</label>
            <input 
              type="password" 
              name='password'
              value={formData.password}
              onChange={handleInput}
              placeholder='Password'
            />
            {/* <h4 style={{color:'red'}}>{errMsg}</h4> */}
            <button>Admin Login</button>
        </form> 
    </>
  )
}

export default AdminLogin