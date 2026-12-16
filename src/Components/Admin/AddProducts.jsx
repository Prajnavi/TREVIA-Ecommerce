import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddProducts = () => {
    const navigate = useNavigate()

    let [formData, setFormData] = useState({
        title : "",
        price : undefined,
        description : "",
        category : "",
        image : "",
        rating : {
            rate : undefined,
            count : undefined
        }
    })

    let handleInput = (e) =>{
        let key = e.target.name
        let val = e.target.value

        // let {rating} = formData
        // setFormData({
        //     ...formData,
        //     [(key === 'rate' || key ==='count') ? rating, [key] : key] : val
        // })

        if (key === 'rate' || key == "count"){
            setFormData({
                ...formData,
                rating : {
                    ...formData.rating,
                    [key] :val
                },
            });
        } else {
            setFormData ({
                ...formData,
                [key]:val
            });
        }
    }

    let handleSubmit  = async (e) =>{
        e.preventDefault()
        try {
            let newProduct = {
            ...formData,
                price : Number(formData.price),
                rating : {
                    rate : Number(formData.rating.rate),
                    count : Number(formData.rating.count)
                }
            }
            // console.log(newProduct)
            await axios.post(`http://localhost:4000/products`, newProduct)
            toast.success('Product is added Successfully.')
            setFormData({
                title : "",
                price : undefined,
                description : "",
                category : "",
                image : "",
                rating : {
                    rate : undefined,
                    count : undefined
                }
            })
            navigate(`/adminportal/products`)
        }
        catch {
            toast.error('Something went Wrong. Check API')

        }
        finally {
            console.log("Task completed")
        }
    }

  return (
    <>
        <div className="add-products">
            <div className="head">
                <h1>Add Product</h1>
                <div className="close">
                    <button onClick={()=>{navigate(`/adminportal/products`)}}>Close</button>
                </div>
            </div>
            <div className="formbox">
                <form action="" onSubmit={handleSubmit}>
                    <label htmlFor=""> Title :
                        <input 
                            type="text" 
                            placeholder='Enter title name' 
                            onChange={handleInput}
                            name='title'
                            value={formData.title}
                            required
                        />
                    </label>
                    <label htmlFor=""> Price :
                        <input 
                            type="text" 
                            placeholder='Enter Price in $' 
                            onChange={handleInput}
                            name='price'
                            value={formData.price}
                            required
                        />
                    </label>
                    <label htmlFor=""> Description :
                        <textarea 
                            type="text" 
                            placeholder='Enter Description' 
                            onChange={handleInput}
                            name='description'
                            value={formData.description}
                            required
                        />
                    </label>
                    <label htmlFor=""> Category :
                        <select 
                            name='category'
                            onChange={handleInput}
                            value={formData.category}
                            required
                        >
                            <option value="">--- Select Category ---</option>
                            <option value="men's clothing">Men's clothing</option>
                            <option value="jewelery">Jewelery</option>
                            <option value="electronics">Electronics</option>
                            <option value="women's clothing">Women's clothing</option>

                        </select>
                    </label>
                    <label htmlFor=""> Image URL :
                        <input 
                            type="text" 
                            placeholder='Enter image url' 
                            onChange={handleInput}
                            name='image'
                            value={formData.image}
                            required
                        />
                    </label>
                    <label htmlFor=""> Rate :
                        <input 
                            type="text" 
                            placeholder='Enter rate' 
                            onChange={handleInput}
                            name='rate'
                            value={formData.rating.rate}
                            required
                        />
                    </label>
                    <label htmlFor=""> Count :
                        <input 
                            type="text" 
                            placeholder='Enter count' 
                            onChange={handleInput}
                            name='count'
                            value={formData.rating.value}
                            required
                        />
                    </label>

                    <button>Add</button>

                </form>
            </div>
        </div>
    </>
  )
}

export default AddProducts