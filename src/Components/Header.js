import React from "react";
import rsaclogo from "../images/rsac_logo.png";

function Header({ user, isLoggedIn }) {
  console.log(user)
  return (
    <div>
      <div className="App py-2">
        <img src={rsaclogo} width={175} height={100} alt="" />
        <h1 className="text-info">
        <b> REMOTE SENSING APPLICATIONS CENTRE, UTTAR PRADESH </b>
        </h1>
        {isLoggedIn && user && <p>Welcome, {user}!</p>}
      </div>
    </div>
  );
}

export default Header;
