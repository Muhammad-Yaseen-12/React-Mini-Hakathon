import { useState } from 'react'
import { auth, createUserWithEmailAndPassword, signOut } from '../config/firebase'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const emailValue = (e) => {
    setEmail(e.target.value)
  }

  const passwordValue = (e) => {
    setPassword(e.target.value)
  }

  const signup = () => {
    if (!email || !password) {
      alert('Please Fill All Fields')
    } else {
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          const user = userCredential.user;
          console.log("User Created:", user);
          signOut(auth).then(() => {
            setEmail('');
            setPassword('');
            navigate('/login');
          }).catch((error) => {
            console.log("Signout Error:", error.message);
          });
        })
        .catch((error) => {
          console.log("Error:", error.message);
          alert(error.message);
        });

    }
  }

  return (
    <>
      <input
        type="email"
        placeholder="Enter Your Email"
        onChange={emailValue}
        value={email}
      />

      <input
        type="password"
        placeholder="Enter Your Password"
        onChange={passwordValue}
        value={password}
      />

      <button onClick={signup}>Signup</button>
    </>
  )
}

export default Signup
