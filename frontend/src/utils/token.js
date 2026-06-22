import {jwtDecode} from 'jwt-decode'

// token expired yoki yo‘qligini tekshiradi
export const isTokenExpired = (token) => {
    if (!token) return true

    const decoded = jwtDecode(token);
    const now = Date.now() / 1000
    
    return decoded.exp < now;
}