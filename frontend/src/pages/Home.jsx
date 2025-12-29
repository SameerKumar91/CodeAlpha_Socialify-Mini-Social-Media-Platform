import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import Feed from "../components/Feed";
import Rightbar from "../components/Rightbar";

export default function Home() {
  return (
    <>
      <Topbar />
      <div className="flex w-full min-h-screen">
        <Sidebar />
        <Feed />
        <Rightbar />
      </div>
    </>
  );
}
