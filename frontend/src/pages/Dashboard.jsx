import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";



function Dashboard() {
	const {logout} = useContext(AuthContext)
	const navigate = useNavigate()
	const [data, setData] = useState(null)

	const handleLogout = async () => {
		await logout()
		navigate('/login')
	}

	useEffect(()=>{
		const getData = async () => {
			const res = await api.get('/me/')
			setData(res.data)
		}
		getData()
	},[])

	return (
		<div>
			<h1>Dashboard</h1>
			{data && (<>
				<h2>First name: {data.first_name}</h2>
				<h2>Last name: {data.last_name}</h2>
				<h2>Email: {data.email}</h2>
			</>) }
			<button onClick={handleLogout}>Logout</button>

			<br /><br />
			<hr />
			<Link to="/">Home page</Link>
		</div>
	)
}

export default Dashboard