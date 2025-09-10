import CartContext from "../context/CartContextApi"
import { useContext, useState } from 'react';

function Cart() {
    let { cartItem, setCartItem } = useContext(CartContext)
    // console.log(cartItem.qty);
    // console.log(setCartItem);

    let totalPrice = cartItem.reduce((acc, item) => {
        return (acc + (item.price * item.qty))
    }, 0)
    console.log(totalPrice);


    let plusFunction = (index) => {
        let productQty = [...cartItem]
        // console.log(productQty);
        productQty[index] = {
            ...productQty[index],
            qty: productQty[index].qty + 1
        }
        setCartItem(productQty)
        console.log(productQty);



        // console.log(cartItem[index].qty);
        // let cartQTY=cartItem[index].qty

        // // setCartItem([...cartItem, cartQTY:plus]);
        // setPlus(plus + 1)
        // setCartItem({...cartItem[index],qty:plus})

    }

    let minusFunction = (index) => {
        let productQty = [...cartItem]
        console.log(productQty);
        if (productQty[index].qty <= 1) {
            alert("NAI HO GA")
            return
        } else {
            productQty[index] = {
                ...productQty[index],
                qty: productQty[index].qty - 1
            }
            setCartItem(productQty)
            console.log(productQty);
        }
    }
    // console.log(cartItem);
    let removeFunction = (e) => {
        // console.log(cartItem[e]);
        let productRemove = [...cartItem]
        productRemove.splice(e, 1)
        console.log(productRemove);
        setCartItem(productRemove)






    }
    let checkOut=()=>{
        alert("Thanks For Order")
        setCartItem([])
    }
    return (
        <>
            <div className="productsCard">
                {cartItem.length === 0 ? <h1>cart empty</h1> : cartItem.map((data, index) => {
                    return (
                        <div className="product" key={index}>
                            <img src={data.image} alt={data.title} />
                            <h5>{data.title}</h5>
                            <p>{data.description}</p>
                            <p>${data.price}</p>
                            <hr />
                            <p>qty{data.qty}</p>
                            <button onClick={() => plusFunction(index)}>+</button>
                            <button onClick={() => minusFunction(index)}>-</button>
                            <button onClick={() => removeFunction(index)}>Remove</button>

                            {/* {console.log(plus)} */}
                            {/* <button>-</button> */}

                        </div>
                    )
                })}
            </div>
            {cartItem.length>0?<p>Total Amount Is: {totalPrice.toFixed(2)}</p>:null}
            {/* // <p>Total Amount Is: {cartItem.length === 0 ? null : totalPrice.toFixed(2)}</p> */}
            {cartItem.length > 0 ? <button onClick={checkOut}>CheckOut</button>:null}


        </>
    )
}

export default Cart