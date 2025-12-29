import React from "react";

export default function Rightbar() {
  return (
    <div className="hidden lg:block flex-[2.5] p-5 bg-gray-50">
        <h4 className="text-lg font-bold mb-4 text-gray-700">Online Friends</h4>
        <ul className="list-none">
            <li className="flex items-center mb-4">
                <div className="relative mr-2">
                    <div className="w-10 h-10 rounded-full bg-green-500"></div>
                    <span className="absolute w-3 h-3 bg-green-300 border-2 border-white rounded-full -top-0.5 right-0"></span>
                </div>
                <span className="font-medium text-gray-600">Demo User</span>
            </li>
        </ul>
    </div>
  );
}
