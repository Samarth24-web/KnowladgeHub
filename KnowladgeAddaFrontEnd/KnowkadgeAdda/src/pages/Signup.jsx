import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const submit = async () => {
    const res = await API.post("/auth/signup", { username,email,password });
    login(res.data);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Signup</h2>
      <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit}>Signup</button>
    </div>
  );
}