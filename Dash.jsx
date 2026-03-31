import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Dash = () => {
   const [data, setData] = useState([]);
   const [Color,setColor] = useState("orange");
   const [Text,setText] = useState("View")
   const Navigate = useNavigate();

   const handleLogout =()=> {
  
     localStorage.removeItem("token")
     Navigate("/")
   }

   const handleClick = () => {
  setColor("green");
  setText("Clicked!");
};

  useEffect(() => {
    axios.get("http://localhost:5100/data")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      {data.map((item, index) => (
        <table
          border="1"
          key={index}
          style={{
            width: "288%",
            textAlign: "center",
            position: "relative",
            left: "167px",
            bottom: "90px",
            borderRadius: "10px",
            marginBottom: "40px",
            border:"1px solid black" 
          }}
        >
          <thead>
            <tr style={{ background: Color ,borderRadius:"23px" }}>
              <th>Name</th>
              <th>Email</th>
              <th>Project</th>
              <th>Phone</th>
              <th>Remark</th>
              
            </tr>
            
          </thead>

          <tbody>
            <tr>
              <td style = {{borderRadius:"23px"}}>{item.name}</td>
              <td style = {{borderRadius:"23px"}}>{item.email}</td>
              <td style = {{borderRadius:"23px"}}>{item.phone}</td>
              <td style = {{borderRadius:"23px"}}>{item.drop}</td>
              <td>
            <button
              style={{
                padding: "6px 12px",
                background: "black",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                backgroundColor: Color
              }}
              onClick={handleClick}
            >
              {Text}
            </button>
          </td>
            </tr>
          </tbody>
        </table>

        
      ))}
        <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          borderRadius: "6px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dash
