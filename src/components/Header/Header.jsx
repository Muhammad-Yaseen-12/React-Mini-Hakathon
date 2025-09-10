import { Link } from 'react-router-dom'
import './Header.css'
import Singout from '../Signout/Singout'
function Header({ isUser }) {
    return (
        <div className="mainHeader">
            <ul>
                <li><Link to="/">Home</Link></li>

                {/* {console.log(!isUser)} */}
                {/* {console.log(isUser)} */}
                {!isUser ? (
                    <>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/signup">Signup</Link></li>
                    </>
                ) : 
                    <>
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                        <Singout/>
                    </>
                }

            </ul>
        </div>
    )
}

export default Header
