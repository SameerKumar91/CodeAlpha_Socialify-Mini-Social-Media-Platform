import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaUser, FaComment, FaBell } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

export default function Topbar() {
  const { user, dispatch } = useContext(AuthContext);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <div className="h-12 w-full bg-blue-600 flex items-center sticky top-0 z-50 text-white px-5 shadow-md justify-between">
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold cursor-pointer">CodeAlpha Social</Link>
      </div>
      <div className="flex-1 flex items-center justify-end gap-4">
        <span className="font-bold">Hello, {user.username}</span>
        <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-bold" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
