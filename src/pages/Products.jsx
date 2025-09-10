import { useContext, useEffect, useState } from 'react';
import './Products.css'
import CartContext from "../context/CartContextApi"
// import Singout from '../components/Signout/Singout';

function Products() {
  let [products, setProducts] = useState([])

  let { cartItem, setCartItem } = useContext(CartContext)
  // console.log(cartItem);


  useEffect(() => {
    fetchAPI()
  }, [])

  
  let fetchAPI = () => {
    fetch('https://fakestoreapi.com/products')
      .then((data) => data.json())
      .then((data) => {
        setProducts(data)
      })
      .catch((err) => console.log(err))
  }



  let cart = (index) => {
    let cartProduct = products[index];

    // let exists = cartItem.find(item => item.id === cartProduct.id);
    let exists=cartItem.find((item)=>{
      return item.id===cartProduct.id
    })
    // console.log(exists);


    if (exists) {
      console.log("Product already in cart");
    } else {
      let cartt = {...cartProduct,  qty: 1 }


      console.log(cartt);

      setCartItem([...cartItem, cartt,]);
      // console.log("Added to cart:", cartt);
    }
  }

  // console.log(cartItem);

  return (
    <>
      <div>Products</div>

      <div className="productsCard">
        {products.map((data, index) => {
          return (
            <div className="product" key={index}>
              <img src={data.image} alt={data.title} />
              <h5>{data.title}</h5>
              <p>{data.description}</p>
              <p>${data.price}</p>

              <button onClick={() => cart(index)}>Add To Cart</button>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default Products
