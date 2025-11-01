import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Weather Dashboard</h1>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
        + Add City
      </button>
    </nav>
  );
};

export default Navbar;
