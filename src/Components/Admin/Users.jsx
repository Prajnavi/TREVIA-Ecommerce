import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
// import EditDocumentIcon from '@mui/icons-material/EditDocument';
import Footer from './../../Pages/Footer';

const Users = () => {
    let navigate = useNavigate()
    let [users, setUsers] = useState([])
    let fetchUsers = async () => {
        let userApi = await axios.get(`http://localhost:4000/users`)
        setUsers(userApi.data)
    }
    useEffect(() => {
        fetchUsers()
    }, [])

    let handleDelete = async (fn, usersId) => {
        let bool = window.confirm(`Do you want to delete ${fn} data ?`)
        if (bool) {
            await axios.delete(`http://localhost:4000/users/${usersId}`)
            //todo : without reload update user data
            // await fetchUsers()
            setUsers(users.filter(elem => elem.id  != usersId))
            //todo : with reload update user data
            // navigate(`adminportal/users`)
            toast.success(`${fn}'s data is deleted successfully.`)
        } else {
            toast.info(`User's data delete operation is failed`)
        }
    }
    return (
        <>
        <div className="users">
            <div className="head">
                <h1>Users</h1>
                <button onClick={() => navigate(`/adminportal/addusers`)}>
                    Add Users
                </button>
            </div>
            <div className="table">
                {users.length === 0 ?
                    <h3>No Users Found</h3>
                : 
                <table>
                    <thead>
                        <tr>
                            <th>SI. No.</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Contact</th>
                            <th>Email</th>
                            <th>Password</th>
                            <th>Place</th>
                            <th>Date of Birth</th>
                            <th>Age</th>
                            <th>Delete User</th>
                            {/* <th>Update User</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((elem, i) => {
                            let { id, firstname, lastname, contact, email, password,  place, dateofbirth} = elem
                            return (
                                <tr key={id}>
                                    <td>{i +1}.</td>
                                    <td>{firstname}</td>
                                    <td>{lastname}</td>
                                    <td>{contact}</td>
                                    <td>{email}</td>
                                    <td onClick={()=>alert(password)}>******</td>
                                    <td>{place}</td>
                                    <td>{dateofbirth}</td>
                                    <td>{new Date().getFullYear() - dateofbirth.slice(0,4)}</td>
                                    <td>
                                        <DeleteIcon
                                            className = "del" 
                                            onClick = {()=>{handleDelete(firstname, id)}}
                                        />
                                    </td>
                                    {/* <td>
                                        <EditDocumentIcon 
                                            className = "del"
                                            onClick = {() => navigate(`/adminportal/addusers/${id}`)}
                                        />
                                    </td> */}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>}
            </div>
        </div>
        <Footer/>
        </>
    )
}
export default Users
