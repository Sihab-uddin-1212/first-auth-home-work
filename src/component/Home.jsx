import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { Form, Link } from "react-router";
import { auth } from "../Fairbase/Fairbase";

import { FiEye, FiEyeOff } from "react-icons/fi";

const Home = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const ref = useRef(null);

  const [password, setPassword] = useState("");

  const focusHendel = () => {
    setShowPassword(!showPassword);
    setTimeout(() => {
      ref.current?.focus();
    }, 0);
  };

  const hendelRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;

    console.log(email, password, terms);
    //reset error text
    setError("");
    setSuccess(false);

    if (!terms) {
      setError("Please accept our terms and condition");
      return;
    }

    const password6Digit = /^.{6,}$/;
    const casePartten = /^(?=.*[A-Z])(?=.*[a-z]).+$/;
    const specalCherecter = /[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`']/;

    if (!password6Digit.test(password)) {
      console.log("password didn`t match");
      setError("password must 6 character or longer");
      return;
    } else if (!casePartten.test(password)) {
      setError("password must contain one upper case and one lower case");
      return;
    } else if (!specalCherecter.test(password)) {
      setError("password must contain one special character");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
        e.target.reset();
        //send a verification email
        sendEmailVerification( result.user)
        .then(() => {
          alert('Please verify your email')
        });
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={hendelRegister}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />

                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    ref={ref}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2 pr-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />

                  <button
                    type="button"
                    onClick={focusHendel}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                </div>

                <div>
                  <label className="label">
                    <input name="terms" type="checkbox" className="checkbox" />
                    Accept all
                  </label>
                </div>

                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
              {success && <p>Create account successFully ..</p>}
              {error && <p className="text-red-500">{error}</p>}
            </form>
            <p>
              Already have an account ? Please{" "}
              <Link to="login" className="text-green-500 font-semibold">
                login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
