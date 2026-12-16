import axios from 'axios'
import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddUsers = () => {
    const conf_pswd = useRef()
    const navigate = useNavigate()
    let [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        contact: "",
        email: "",
        place: "",
        dateofbirth: "",
        password: ""
    })

    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value
        // console.log(key, val)
        // console.log(conf_pswd.current.value)

        if (key != "") {
            setFormData({
            ...formData,
            [key]: val
        })
        }
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        // console.log(formData)
        // console.log(conf_pswd)


        try {
            if (formData.password != conf_pswd.current.value) {
                toast.error(`Confirmation failed...!!!`)
            } else{
                axios.post(`http://localhost:4000/users`, formData)
                toast.success(`User is Registered`)
                navigate(`/adminportal/users`)

                setFormData({
                    firstname: "",
                    lastname: "",
                    contact: "",
                    email: "",
                    place: "",
                    dateofbirth: "",
                    password: ""
                })
            }
        } catch (error) {
            toast.error(`NetWork Issue ${error}`)
        } finally {
            console.log(`Done ...!`)
        }
    }
    return (
        <div className="add-users">
            <div className="page-heading">
                <p className="head-orange">USER MANAGEMENT</p>
                <h2>Add User Details</h2>
                <p className="description">
                    Create a customer profile and keep their details together.
                </p>
            </div>

            <div className="formbox">
                <div className="form-intro">
                    {/* <div className="form-mark" aria-hidden="true">♛</div> */}
                    <div>
                        <h3>New customer</h3>
                        <p>Enter the details below</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <label className="name-label">
                        <span>User name</span>
                        <div className="name-fields">
                            <input
                                type="text"
                                placeholder="First name"
                                name='firstname'
                                value={formData.firstname}
                                onChange={handleInput}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Last name"
                                name='lastname'
                                value={formData.lastname}
                                onChange={handleInput}
                                required
                            />
                        </div>
                    </label>

                    <label>
                        <span>Date of birth</span>
                        <input
                            type="date"
                            name='dateofbirth'
                            value={formData.dateofbirth}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <label>
                        <span>Contact number</span>
                        <input
                            type="tel"
                            placeholder="Enter contact number"
                            pattern="[6-9][0-9]{9}"
                            name='contact'
                            value={formData.contact}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <label>
                        <span>Place</span>
                        <input
                            type="text"
                            placeholder="Enter place"
                            name='place'
                            value={formData.place}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <label>
                        <span>Email address</span>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            name='email'
                            value={formData.email}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <label>
                        <span>Password</span>
                        <input
                            type="password"
                            placeholder="Enter password"
                            name='password'
                            value={formData.password}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                        <span>Confirm Password</span>
                        <input
                            type="password"
                            placeholder="Enter Confirm password"
                            ref={conf_pswd}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <button className="add-user-button" type="submit">
                        Add User
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AddUsers