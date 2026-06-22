import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/authContext";


function Login() {
	const { setAccessToken } = useContext(AuthContext)
	const [username, setUsername] = useState("")
	const [password, setPassword] = useState('')
	const navigate = useNavigate()

	const handleLogin = async (e) => {
		e.preventDefault();
		try {
			
			const res = await api.post('/login/', {username, password})
			localStorage.setItem('access', res.data.access)
			setAccessToken(res.data.access)
			navigate("/dashboard");
		} catch (err) {
			console.log(err);
			alert( err)
		}
	}

	return (
		<div>
			<h2>Login</h2>
			<input type="text" placeholder="username" name="username" onChange={(e) => setUsername(e.target.value)} /> <br /><br />
			<input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /> <br /><br />
			<button onClick={handleLogin}>Login</button>

			<br />
			<hr />
			<Link to='/signup'>Signup</Link>
		</div>
	)
}

export default Login