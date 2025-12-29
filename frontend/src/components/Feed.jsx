import React, { useState, useEffect } from "react";
import Post from "./Post";
import Share from "./Share";
import axios from "axios";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get("/api/posts/timeline");
      setPosts(res.data);
    };
    fetchPosts();
  }, []);

  return (
    <div className="flex-[4] p-5">
        <Share />
        {posts.map((p) => (
          <Post key={p._id} post={p} />
        ))}
    </div>
  );
}
