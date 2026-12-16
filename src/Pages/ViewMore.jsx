import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const ViewMore = () => {
  const  navigate = useNavigate()
  let params = useParams()
  let location = useLocation()
  let bool = location.pathname.startsWith(`/adminportal`)
  //! or
  // Number(document.URL.split('/')[document.URL.split('/').length -1])

  // console.log(params.id)
  let productId = params.id
  // alert(productId)

  let [productData, setProductData] = useState({})
  let fetchSingleProduct = async () =>{
    let product =  await axios.get(`http://localhost:4000/products/${productId}`)
    setProductData(product.data)
  }

  useEffect(()=>{
    fetchSingleProduct()
  }, [])

  // console.log(productData)
  let {id, title, price,description , category, image, rating} = productData

  let handleDelete = async() =>{
    let bool = window.confirm('Do you want to delete this product ?')
    if (bool) {
      await axios.delete(`http://localhost:4000/products/${productId}`)
      toast.info('Product is deleted')
      navigate(`/adminportal/products`)
    } else {
      toast.warn('Product is not deleted')
    }
  }
  let handleClose = () =>{
    (bool) ? navigate(`/adminportal/products`) :  navigate(`/usersportal/products`)
  }

  let handleCart = async (productId) =>{
    let data = {"productId" : productId}
    await axios.post(`http://127.0.0.1:4000/carts`, data)
    navigate(`/usersportal/carts`)
    
  }

  return (
    <>
      <div className="viewmore">
        <div className="card">
          <div className="left">
            <div className="category">{category}</div>
            <div className="image">
              <img src={image} alt="" />
            </div>
          </div>
          <div className="right">
            <div className="close">
              <button onClick={()=>handleClose()}>Close</button>
            </div>
            <div className="title">{title}</div>
            <div className="desc">{description}</div>
            <div className="box">
              <div className="rating">
                <h3 id='rate'>{rating?.rate} </h3>
                <h3 id='count'>{rating?.count}</h3>
                {/* with hel of object if i write ? this is optional chaining */}
              </div>
              <div className="price">{Math.floor(price*92.65)}.00 /-</div>
            </div>
            <div className="delete">
                {bool ? <button onClick={handleDelete}>Delete</button> : <button onClick={()=>handleCart(id)}>Add to Cart</button>}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewMore