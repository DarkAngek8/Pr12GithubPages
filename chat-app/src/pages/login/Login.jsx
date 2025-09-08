import React, { useState } from 'react'
import './Login.css'
import assets from '../../assets/assets'
import { signup,login, resetPass } from '../../config/firebase'
const Login = () => {
  const [currentState,setCurrState] = useState("Sign up");
  const [userName,setUserName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const onSubmitHandler = (e)=>{
    e.preventDefault();
    console.log("Submitting with:", userName, email, password);
    if(currentState==="Sign up"){
      signup(userName,email,password)
    }
    else{
      login(email,password)
    }
  }

  return (
    <div className='login'>
      <img src={assets.logo_big} alt="" className="logo"/>
      <form onSubmit={onSubmitHandler} className="login-form">
        <h2>{currentState}</h2>
        <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" placeholder='Email address'  className="form-input" required />
        {currentState === "Sign up"?<input onChange={(e)=>setUserName(e.target.value)} value={userName} type="text" placeholder='username' className="form-input" required />:null}
        <input onChange={(e)=>setPassword(e.target.value)} value={password} type="password" placeholder='password' className="form-input" required />
        <button type='submit'>{currentState === "Sign up"?"Create acount":"Login"}</button>
        <div className="login-term">
          <input type="checkbox" />
          <p>Agree to the terms of use &  privacy policy.</p>
        </div>
        <div className="login-forgot">
          {
            currentState === "Sign up"
            ?<p className="login-toggle">Already have an account? <span onClick={()=> setCurrState("Login")}>Login here.</span> </p>
            :<p className="login-toggle">Don't have an account? <span onClick={()=> setCurrState("Sign up")}>Sign up here.</span> </p>
          }
          {currentState === "Login" ?<p className="login-toggle">Forgot your password? <span onClick={()=> resetPass(email)}>reset password</span> </p> :null }
        </div>
      </form>
    </div>
  )
}

export default Login