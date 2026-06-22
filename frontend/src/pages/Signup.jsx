import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null)

  const handleSignup = async () => {
    try {
      await api.post("/signup/", {
        username: username,
        first_name: firstName,
        last_name: lastName,
        email: email,
        password: password
      });
      alert("Registered! Now login");
      navigate("/login")
    } catch (err) {
      if (err.response) {
        setError(err.response.data)
      } else {
        setError({ detail: "Network error" });
      }
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      {error && <p style={{ color: "red", fontSize: "16px", marginTop: "10px" }}>{JSON.stringify(error)}</p>}

      <input type="text" name="username" placeholder="Username" onChange={(e) => setUsername(e.target.value)} /> <br /> <br />
      <input type="text" placeholder="First name" onChange={(e) => setFirstName(e.target.value)} /> <br /> <br />
      <input type="text" placeholder="Last name" onChange={(e) => setLastName(e.target.value)} /> <br /> <br />
      <input type="email" name="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} /> <br /> <br />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /> <br /> <br />

      <button onClick={handleSignup}>Signup</button>

      <br />
      <hr />
      <Link to='/login'>Login</Link>
    </div>
  );
}

export default Signup;