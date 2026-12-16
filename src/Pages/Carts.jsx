import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Products from './Products';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Footer from './Footer';

const Carts = () => {
    let [products, setProducts] = useState([])
    let [cartIds, setCartIds] =useState([])
    let navigate = useNavigate()
    
    // let fetchCarts = async () =>{
    //     let apidata = await axios.get(`http://localhost:4000/carts`)
    //     let cartProductIds = apidata.data.map((elem)=> elem.productId)
    //     setCartIds(cartProductIds)
    // }  
    // let fetchProducts = async ()=>{
    //     let apidata = await axios.get(`http://127.0.0.1:4000/products`)
    //     setProducts(apidata.data)
    // }

    // useEffect(()=>{
    //     fetchCarts();
    //     fetchProducts()
    // }, [])
    
    useEffect(() => {
        let fetchData = async () => {
            let cartData = await axios.get('http://localhost:4000/carts')
            let productData = await axios.get('http://localhost:4000/products')

            // let cartProductIds = cartData.data.map(elem => elem.productId)

            setProducts(productData.data)
            // setCartIds(cartProductIds)
            setCartIds(cartData.data)
        }
        fetchData()
    }, [])

    let cart_product = []
    cartIds.map(elem => cart_product[cart_product.length]=products.find(prod=>prod.id==elem.productId))
    console.log(cart_product)

    let deleteCart = async() =>{
        await Promise.all(
            cartIds.map((elem) =>{
                return axios.delete(`http://localhost:4000/carts/${elem.id}`)
            })
        )
        
    }

    let handleOrder =()=>{
        let bool = confirm('Click OK to confirn Order')
        if (bool){
            deleteCart()
            toast.success('Order Placed Successfully')
            setCartIds([])
        } else {
            toast.error(`Couldnot Placed Order. Please Click Order Now`)
        }
        
    }
    let clearCart =()=> {
        let bool = confirm('Are Sure ? You may loose the products...')
        if (bool){
            deleteCart()
            toast.error('All products are removed from cart')
            setCartIds([])
        } else {
            toast.success('Your products are safe in cart')
        }
    }
    let finalAmount = cart_product.reduce((total, elem) => {
    return total + Number(elem.price)
}, 0)

    return (
        <>
            <div className="cart-head">
                <h1>Your Cart</h1>
            </div>
            <div className="cart-products">
                {
                    (cart_product.length === 0) ? 
                    <div className="empty-cart">
                        <h2>Your Cart is Empty</h2>
                        <h3>A Little More Style, A Little More You.</h3>
                        <button onClick={()=>navigate(`/usersportal/products`)}>Start Shopping</button>
                    </div> :
                    <>
                    <div className="cart-products">
                        {cart_product?.map((elem, index)=>{
                            let {image, id, title, price, category, rating} = elem
                            let {rate, count} = rating
                            return(
                                <div key={id +index} className="card">
                                    <div className="category">
                                        <p>{category}</p>
                                    </div>
                                    <div className="details">
                                        <div className="left">
                                            {/* <p>{index + 1}</p> */}
                                            <img src={image} alt="" />
                                        </div>
                                        <div className="right">
                                            <h3>{title}</h3>
                                            <div className="price">{Math.floor(price*92.65)}.00 /-</div>
                                            <div className="rating">
                                                <div className="rate">{rate}</div>
                                                <div className="count">{count}</div>
                                            </div>
                                            <div className="view">
                                                <button onClick={()=>{
                                                    navigate(`/usersportal/view_more/${id}`)
                                                }}>View More</button>
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                            )
                        })}
                    </div>
                    <div className="cart-end">
                        <h2>Your Final Amount : {Math.floor(finalAmount*92.65)}.00/-</h2>
                        <button className='order' onClick={()=>{handleOrder()}}>Order Now</button>
                        <button className='clear-cart' onClick={()=>{clearCart()}}>Clear Cart</button>
                    </div>
                    </>
                }
            </div>
            <Footer />
        </>
    )
}

export default Carts