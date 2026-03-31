//import axios from "axios";
//import { useEffect, useState } from "react";
import Login from "./login";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dash from "./dash";
import { Navigate } from "react-router-dom";

function App() {

  const token = localStorage.getItem("token");
  
 
  return (



 <>
 
  <BrowserRouter>
     <Routes>
      <Route path="/" element={<Login />} />
      <Route path = "/dash" element={token ? <Dash /> : <Navigate to="/" />}/>
    </Routes> 
    
    </BrowserRouter>

    
 </>
    

    
  )
}

export default App;
