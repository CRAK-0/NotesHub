import React from "react";

const Loading = () => {
  return (
    <div className="h-screen w-screen bg-black flex flex-col justify-center items-center gap-6">
      <div className="h-16 w-16 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>

      <h1 className="text-2xl font-semibold text-white tracking-wide">
        Loading...
      </h1>
    </div>
  );
};

export default Loading;
