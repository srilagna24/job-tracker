import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email: email,
          password: password
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login successful");

      navigate("/dashboard");

    } catch (error) {

      alert("Invalid email or password");

    }
  };

  return (

    <div
      style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        height:"80vh"
      }}
    >

      <form
        onSubmit={handleSubmit}
        style={{
          width:"350px",
          padding:"30px",
          border:"1px solid #ddd",
          borderRadius:"10px",
          background:"#fff"
        }}
      >

        <h2 style={{textAlign:"center"}}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          style={{
            width:"100%",
            padding:"10px",
            marginTop:"15px"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          style={{
            width:"100%",
            padding:"10px",
            marginTop:"15px"
          }}
        />

        <button
          type="submit"
          style={{
            width:"100%",
            padding:"10px",
            marginTop:"20px",
            background:"#3B82F6",
            color:"white",
            border:"none",
            borderRadius:"6px",
            cursor:"pointer"
          }}
        >
          Login
        </button>

        <p style={{marginTop:"15px", textAlign:"center"}}>
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>

      </form>

    </div>

  );
}

export default Login;
