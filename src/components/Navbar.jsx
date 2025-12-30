import React from "react";

const Navbar = ({ status, setProducts }) => {
  return (
    <div>
      <p>Navbar</p>
      <p>About</p>
      <p>Service</p>
      <p>Address</p>
      <p>Network status:{status}</p>
    </div>
  );
};

export default Navbar;
