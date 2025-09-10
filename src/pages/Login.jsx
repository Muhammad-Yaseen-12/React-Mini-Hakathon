import { useState } from 'react'
import { auth, signInWithEmailAndPassword } from '../config/firebase'
function Login() {
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let emailValue = (e) => {
    // console.log(e);
    setEmail(e.target.value)

  }
  let passwordValue = (e) => {
    // console.log(e);
    setPassword(e.target.value)

  }
  let login = () => {
    if (!email || !password) {
      alert('Please Fill All Fields')
    } else {

      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          console.log(user);

          // ...
        })
        .catch((error) => {
          console.log(error);

        });
    }
    setEmail('')
    setPassword('')
  }
  return (
    <>
      <input type="email" placeholder='Enter Your Email' onChange={emailValue} value={email} />
      <input type="password" placeholder='Enter Your Email' onChange={passwordValue} value={password} />
      <button onClick={login}>Login</button>
    </>
  )
}

export default Login