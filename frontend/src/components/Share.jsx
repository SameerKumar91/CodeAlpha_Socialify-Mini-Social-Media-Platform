import React, { useContext, useRef } from "react";
import { FaPhotoVideo, FaTag, FaMapMarkerAlt, FaSmile } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

export default function Share() {
  const { user } = useContext(AuthContext);
  const desc = useRef();

  const submitHandler = async (e) => {
    e.preventDefault();
    const newPost = {
      userId: user._id,
      desc: desc.current.value,
    };
    try {
      await axios.post("/api/posts", newPost);
      window.location.reload();
    } catch (err) {}
  };

  return (
    <div className="w-full h-40 rounded-lg shadow-md bg-white p-4 mb-6">
      <div className="h-full flex flex-col justify-between">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold mr-3 text-gray-600">
             {user.username.charAt(0).toUpperCase()}
          </div>
          <input
            placeholder={`What's on your mind ${user.username}?`}
            className="w-full focus:outline-none"
            ref={desc}
          />
        </div>
        <hr className="my-3" />
        <form className="flex items-center justify-between" onSubmit={submitHandler}>
          <div className="flex ml-2 space-x-4">
             <span className="text-sm text-gray-500 font-medium cursor-pointer hover:text-blue-500">Add Photo</span>
          </div>
          <button className="bg-green-600 text-white font-medium py-1 px-4 rounded hover:bg-green-700" type="submit">
            Share
          </button>
        </form>
      </div>
    </div>
  );
}
