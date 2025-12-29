import axios from "axios";
import { useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const username = useRef();
  const email = useRef();
  const password = useRef();
  const passwordAgain = useRef();
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();
    if (passwordAgain.current.value !== password.current.value) {
      passwordAgain.current.setCustomValidity("Passwords don't match!");
    } else {
      const user = {
        username: username.current.value,
        email: email.current.value,
        password: password.current.value,
      };
      try {
        await axios.post("/api/auth/register", user);
        navigate("/login");
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-4xl h-[70vh] flex shadow-lg rounded-xl overflow-hidden bg-white">
        <div className="flex-1 bg-blue-600 flex flex-col justify-center items-center text-white p-10">
          <h3 className="text-4xl font-extrabold mb-4">CodeAlpha Social</h3>
          <span className="text-xl text-center">Join the community and start sharing your moments today.</span>
        </div>
        <div className="flex-1 flex flex-col justify-center p-10">
          <form className="flex flex-col gap-4" onSubmit={handleClick}>
             <h2 className="text-3xl font-bold text-gray-700 mb-2">Register</h2>
            <input placeholder="Username" required ref={username} className="p-3 border rounded-lg text-lg focus:outline-none" />
            <input placeholder="Email" required ref={email} type="email" className="p-3 border rounded-lg text-lg focus:outline-none" />
            <input placeholder="Password" required ref={password} type="password" minLength="6" className="p-3 border rounded-lg text-lg focus:outline-none" />
            <input placeholder="Confirm Password" required ref={passwordAgain} type="password" className="p-3 border rounded-lg text-lg focus:outline-none" />
            <button className="p-3 rounded-lg bg-green-600 text-white font-bold text-lg hover:bg-green-700" type="submit">Sign Up</button>
            <div className="text-center mt-4">
                <span className="text-gray-500">Already have an account? </span>
                <Link to="/login" className="text-blue-600 font-bold hover:underline">Log in</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
