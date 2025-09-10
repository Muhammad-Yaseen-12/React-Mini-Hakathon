import { useState } from 'react'
import userContext from './CartContextApi'

function UserContextProvider({ children }) {
    // let userName = "Yaseen"
    let [cartItem, setCartItem] = useState([])
    return (
        <userContext.Provider value={{ cartItem, setCartItem }}>
            {/* {console.log(children)} */}
            {children}
        </userContext.Provider>
    )
}

export default UserContextProvider