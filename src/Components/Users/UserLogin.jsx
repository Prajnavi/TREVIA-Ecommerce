import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UserLogin = () => {
  let [usersData, setUsersData] = useState([])
  let navigate = useNavigate()

  const fetchUsersApi = async ()=> {
    try {
      let userApi = await axios.get(`http://localhost:4000/users`)
      setUsersData(userApi.data)
    } catch {
      toast.error('Something Went Wrong!, Check your Network')
    // } finally {
    //   console.log('Completed userApi Task')
    // }
    }
  }

  useEffect(()=>{
    fetchUsersApi()
  }, [])

  // console.log(usersData)

  let allUsersEmail = usersData.map(elem => elem.email )
  // let allUsersPassword = usersData.map(elem => elem.password)
  // console.log(allUsersEmail, allUsersPassword)

  //  todo :colect iput values from the input 
  let [formData, setFormData] = useState({email:"", password :""})

  let handleInput =(e) =>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  let handleSubmit = (e) =>{
    e.preventDefault()
    let {email, password} = formData

    let emailIndex = allUsersEmail.indexOf(email)
    // let passwordIndex =  allUsersPassword.indexOf(password) //! if multiple users means we will not get diffrent index

    //  todo: check the meail is present or not in data base and target index value
    if (emailIndex !== -1){
      // ? targeting object based on email index and collect password
      let userPassword = usersData[emailIndex].password

      if (password === userPassword){
        toast.success('Login Successfull')
        navigate(`/usersportal`) //* before setter
        setFormData({email:"", password :""})

      } else {
        toast.error('Invalid Password')
      }
    }
    else {
      toast.error('Invalid Email Address')
    }

  }

  return (
    <>
       <form action="" onSubmit={handleSubmit}>
          <input 
            type="email"
            placeholder='Email Address' 
            onChange={handleInput}
            name = "email"
            value={formData.email}
          />
          <input 
            type="password" 
            placeholder='Password'
            onChange={handleInput}
            name ="password"
            value={formData.password}
          />
          <button> User Login</button>
        </form>
    </>
  )
}

export default UserLogin;
