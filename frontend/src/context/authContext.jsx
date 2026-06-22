import { createContext, useState, useEffect } from "react";
import api from "../services/api";
import { isTokenExpired } from "../utils/token";

import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const navigate = useNavigate()
	const [accessToken, setAccessToken] = useState(null);
	const [loading, setLoading] = useState(true);

	// 🔥 logout
	const logout = async () => {
		try {
			await api.post('/logout/', {}, { withCredentials: true })
		} catch (err) {
			console.log(err)
		} finally {
			localStorage.removeItem("access");
			setAccessToken(null);
		}
	};

	// 🔥 APP START
	useEffect(() => {
		const initAuth = async () => {
			try {
				const token = localStorage.getItem("access");
				// 🔥 token yo‘q bo‘lsa STOP
				if (!token) {
					setAccessToken(null);
					return;
				}
				// 🔥 token valid bo‘lsa ishlat
				if (!isTokenExpired(token)) {
					setAccessToken(token);
					return;
				}
				// 🔥 faqat shu yerda refresh
				const res = await api.post("/token/refresh/");
				localStorage.setItem("access", res.data.access);
				setAccessToken(res.data.access);
			} catch {
				setAccessToken(null);
				localStorage.removeItem("access");
			} finally {
				setLoading(false);
			}
		};
		initAuth();
	}, []);

	// 🔥 INTERCEPTOR
	useEffect(() => {
		const req = api.interceptors.request.use((config) => {
			const token = localStorage.getItem("access");
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
			return config;
		});

		const res = api.interceptors.response.use(
			(res) => res,
			async (err) => {
				const original = err.config;

				if (original._retry) {
					return Promise.reject(err);
				}

				if (err.response?.status === 401) {
					original._retry = true;

					try {
						localStorage.removeItem("access");
						const r = await api.post("/token/refresh/");
						localStorage.setItem("access", r.data.access);
						setAccessToken(r.data.access);

						original.headers.Authorization = `Bearer ${r.data.access}`;
						return api(original);
					} catch (refreshError) {
						// 🔥 MUHIM QISM (loopni to‘xtatadi)
						localStorage.removeItem("access");

						navigate("/login");

						return Promise.reject(refreshError);
					}
				}

				return Promise.reject(err);
			}
		);

		return () => {
			api.interceptors.request.eject(req);
			api.interceptors.response.eject(res);
		};
	}, []);

	return (
		<AuthContext.Provider value={{ accessToken, setAccessToken, loading, logout }}>
			{children}
		</AuthContext.Provider>
	);
};