import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Footer from './Footer'

const Products = () => {
    let location = useLocation()
    let bool = location.pathname.startsWith('/adminportal')
    let [products, setProducts] = useState([])
    let [filteredProduct, setFiltredProduct] = useState([])
    let fetchApi = async () =>{
        // axios will return the content in api
       let apidata = await axios.get(`http://localhost:4000/products`)
       setProducts(apidata.data)
       setFiltredProduct(apidata.data)
        //  console.log(apidata.data)

    }
    useEffect(()=>{
        fetchApi()
    }, [])
    // console.log(products)
    const navigate = useNavigate()
    let handleViewMoreBtn = (id) =>{
        if (bool === true) {
            navigate(`/adminportal/view_more/${id}`)
        } else {
            navigate(`/usersportal/view_more/${id}`)
        }
    }
    // let unique = []
    // if (products.length !== 0){
    //      let cat = products.map((elem)=>{
    //     return elem.category
    //     // console.log(elem.category)
    //     })
    //     let unique = [...new Set(cat)]
    //     // console.log(unique)
    // }
    const unique = [...new Set(products.map(item => item.category))]
    let handlefilter = (type) =>{
        setFiltredProduct(products.filter((elem)=>{
            return elem.category === type
        }))
    }
  return (
    <>
        <div className="products">
            <div className="head">
                <h1>All Products</h1>
                {/* ! */}
                { bool && <button onClick={()=> navigate(`/adminportal/addproducts`)}>Add Products</button>}
            </div>
            <div className="filter-bar">
                <button onClick={()=> setFiltredProduct(products)}>All</button>
                {unique.map ((elem, i)=>{
                    return (
                        <button key={i} onClick={()=> handlefilter(elem)}>{elem.toUpperCase()}</button>
                    )
                })}
            </div>
            <div className="container">
                {filteredProduct.map((elem)=>{
                    let {id, title, category, price, rating, image} = elem
                    return (
                        <div className="card" key={id} onClick={()=>{handleViewMoreBtn(id)}}>
                            <h1 className="category">{category}</h1>
                            <img src={image} alt={id} />
                            <h1 className='title'>{title}</h1>
                            <div className="rate-price">
                                <div className="rate">
                                    <div className="rate">
                                        {rating.rate}
                                    </div>
                                    <div className="count">
                                        {rating.count}
                                    </div>
                                </div>
                                <div className="price">{Math.floor(price*92.65)}.00 /-</div>
                            </div>
                            {/* <div className="btn">
                                <button onClick={()=>{handleViewMoreBtn(id)}} >View More</button>
                            </div> */}
                        </div>
                    )
                })}
            </div>
        </div>
        <Footer />
    </>
  )
}

export default Products