import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios"
 import { useNavigate } from 'react-router-dom';
 



const Login = () => {

   const [Username,setUsername] = useState()
   const [Password,setPassword] = useState()
   const Navigate = useNavigate()

   const handleLogin = (e) => {

      e.preventDefault()

      axios.post("http://localhost:5002/data1",{
         username:Username,
         password:Password
      })

  .then(res => {
    localStorage.setItem("token", res.data.token);
      alert("Login Success");
      Navigate("/dash", { replace: true });
      

    })
    .catch(err => {
      alert(err.message);
    });

   }

   

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "80px" }}>
      <form onSubmit={handleLogin}
        style={{
          background: "orange",
          width: "320px",
          padding: "25px",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          position:"relative",
          left:"525px",
          bottom:"60px"
        }}
      >
        <label>User Name</label>
        <input
         onChange={(e) => setUsername(e.target.value)}
          type="text"
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid black"
          }}
        />

        <label>Password</label>
        <input
          type="password"
          onChange = {(e)=>setPassword(e.target.value)}
   
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid black"
          }}
        />

        <Button type="submit" variant="dark">Submit</Button>
      </form>
    </div>
  );
};

export default Login;
