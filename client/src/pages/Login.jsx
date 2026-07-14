import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

   const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

localStorage.setItem("token", response.data.token);
localStorage.setItem("role", response.data.role);
localStorage.setItem("name", response.data.name);
navigate("/books");

console.log("Login Successful");
    } catch (error) {
      console.error(error.response?.data);
    }
  };



  return (
    <div>
      <h2>Login Page</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />


      

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;