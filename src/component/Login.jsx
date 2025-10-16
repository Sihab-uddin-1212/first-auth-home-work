import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../Fairbase/Fairbase";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {

    const [error ,setError] = useState('')
    const ref = useRef()


  const hendelSignUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    // console.log(email, password);
    setError('')
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        // console.log(user)
         if(!user.emailVerified){
            alert('Please verify your email')
         }
      })
      .catch((error) => {
        const errorMessage = error.message;
        setError(errorMessage) 
        return
      });
  };

  const hendelForgetPassword =()=>{
    const email = ref.current.value 
    console.log(email)
    sendPasswordResetEmail(auth, email)
  .then(() => {
    console.log('check your email')
  })
  .catch();
    
  }


  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Sign up now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={hendelSignUp}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                ref={ref}
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <input
                  name="password"
                  type="password"
                  className="input"
                  placeholder="Password"
                />
                <div onClick={hendelForgetPassword}>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">sign</button>
              </fieldset>
            </form>
            <p>
              Create account ? Register Now{" "}
              <Link to="/" className="text-green-500 font-semibold">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
Login;
