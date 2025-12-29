import React, { useContext, useRef } from "react";
import { loginCall } from "../apiCalls";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const email = useRef();
  const password = useRef();
  const { isFetching, dispatch, error } = useContext(AuthContext);

  const handleClick = (e) => {
    e.preventDefault();
    loginCall(
      { email: email.current.value, password: password.current.value },
      dispatch
    );
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-4xl h-[70vh] flex shadow-lg rounded-xl overflow-hidden bg-white">
        <div className="flex-1 bg-blue-600 flex flex-col justify-center items-center text-white p-10">
          <h3 className="text-4xl font-extrabold mb-4">CodeAlpha Social</h3>
          <span className="text-xl text-center">Connect with friends and the world around you on CodeAlpha.</span>
        </div>
        <div className="flex-1 flex flex-col justify-center p-10">
          <form className="flex flex-col gap-4" onSubmit={handleClick}>
            <h2 className="text-3xl font-bold text-gray-700 mb-2">Login</h2>
            <input placeholder="Email" type="email" required className="p-3 border rounded-lg text-lg focus:outline-none focus:border-blue-500" ref={email} />
            <input placeholder="Password" type="password" required minLength="6" className="p-3 border rounded-lg text-lg focus:outline-none focus:border-blue-500" ref={password} />
            <button className="p-3 rounded-lg bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 disabled:bg-blue-300" disabled={isFetching}>
              {isFetching ? "Loading..." : "Log In"}
            </button>
            {error && <span className="text-red-500 text-center text-sm">Invalid email or password</span>}
            <div className="text-center mt-4">
                <span className="text-gray-500">Don't have an account? </span>
                <Link to="/register" className="text-blue-600 font-bold hover:underline">Register</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
