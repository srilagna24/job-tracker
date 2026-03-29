import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (

    <nav style={{
      padding:"15px",
      background:"#0f172a",
      color:"white",
      display:"flex",
      justifyContent:"space-between"
    }}>

      <h2>Job Tracker</h2>

      <div style={{display:"flex", gap:"20px"}}>

        <Link to="/" style={{color:"white"}}>Home</Link>

        {user && <Link to="/dashboard" style={{color:"white"}}>Dashboard</Link>}

        {user && <Link to="/add" style={{color:"white"}}>Add Application</Link>}

        {!user && <Link to="/login" style={{color:"white"}}>Login</Link>}

        {!user && <Link to="/signup" style={{color:"white"}}>Signup</Link>}

        {user && (
          <button
            onClick={handleLogout}
            style={{
              background:"transparent",
              border:"1px solid white",
              color:"white",
              cursor:"pointer"
            }}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;

