import React from "react";
import { FaRss, FaVideo, FaUserFriends, FaBookmark } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="hidden md:block flex-[2] h-[calc(100vh-50px)] sticky top-12 p-5 bg-gray-50">
      <ul className="list-none mb-5">
        <li className="flex items-center mb-5 cursor-pointer text-gray-700 hover:text-blue-600">
          <FaRss className="mr-3" /> <span className="font-medium">Feed</span>
        </li>
        <li className="flex items-center mb-5 cursor-pointer text-gray-700 hover:text-blue-600">
          <FaVideo className="mr-3" /> <span className="font-medium">Videos</span>
        </li>
        <li className="flex items-center mb-5 cursor-pointer text-gray-700 hover:text-blue-600">
          <FaUserFriends className="mr-3" /> <span className="font-medium">Groups</span>
        </li>
      </ul>
    </div>
  );
}
