import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import Home from "../pages/Home"
import Login from "../pages/Login"
import Products from '../pages/Products'
import Singup from '../pages/Signup'
import Header from '../components/Header/Header'
import { auth, onAuthStateChanged } from '../config/firebase'
import { useEffect, useState } from 'react'
import Cart from '../pages/Cart'


function AllRoute() {
    let [isUser, setIsUser] = useState(null)
    let [loading, setLoading] = useState(true)

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                const uid = user.uid;
                // console.log(uid);
                setIsUser(true)
            } else {
                setIsUser(false)

            }
            setLoading(false)
        });
    }, [])
    if (loading) {
        return <h1>loading...</h1>
    }

    return (
        <BrowserRouter>
            <Header isUser={isUser} />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cart" element={isUser ?<Cart />: <Navigate to="/login" />} />
                <Route path="/products" element={isUser ? <Products /> : <Navigate to="/login" />} />
                <Route path="/login" element={!isUser ? <Login /> : <Navigate to="/products" />} />
                <Route path="/signup" element={!isUser ? <Singup /> : <Navigate to="/products" />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AllRoute
