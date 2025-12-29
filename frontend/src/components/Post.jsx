import React, { useState, useEffect, useContext } from "react";
import { FaThumbsUp } from "react-icons/fa";
import axios from "axios";
import { format } from "timeago.js";
import { AuthContext } from "../context/AuthContext";

export default function Post({ post }) {
  const [like, setLike] = useState(post.likes.length);
  const [isLiked, setIsLiked] = useState(false);
  const [user, setUser] = useState({});
  const { user: currentUser } = useContext(AuthContext);

  useEffect(() => {
    setIsLiked(post.likes.includes(currentUser._id));
  }, [currentUser._id, post.likes]);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(`/api/users?userId=${post.userId}`);
      setUser(res.data);
    };
    fetchUser();
  }, [post.userId]);

  const likeHandler = () => {
    try {
      axios.put("/api/posts/" + post._id + "/like", { userId: currentUser._id });
    } catch (err) {}
    setLike(isLiked ? like - 1 : like + 1);
    setIsLiked(!isLiked);
  };

  return (
    <div className="w-full rounded-lg shadow-md bg-white my-6 p-4">
      <div className="flex items-center mb-4">
         <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold mr-3 text-gray-600">
             {user.username ? user.username.charAt(0).toUpperCase() : "?"}
         </div>
         <span className="font-bold mr-2 text-lg">{user.username}</span>
         <span className="text-xs text-gray-500">{format(post.createdAt)}</span>
      </div>
      <div className="mb-4">
        <span className="text-base text-gray-800">{post.desc}</span>
      </div>
      <div className="flex items-center pt-2 border-t">
        <FaThumbsUp 
          className={`mr-2 cursor-pointer text-xl ${isLiked ? "text-blue-600" : "text-gray-300"}`} 
          onClick={likeHandler} 
        />
        <span className="text-sm text-gray-600 font-medium">{like} people like this</span>
      </div>
    </div>
  );
}
