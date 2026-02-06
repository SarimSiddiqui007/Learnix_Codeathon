import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await loginUser({ name, email });
    localStorage.setItem("userId", res.data.id);
    navigate("/skills");
  };

  return (
    <div className="container mt-5">
      <h2>LearniX Login</h2>
      <input className="form-control mb-2" placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input className="form-control mb-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button className="btn btn-primary" onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
