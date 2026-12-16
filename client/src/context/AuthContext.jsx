import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true); // true until /me answers

    // On first load, ask the server who the cookie belongs to
    useEffect(() => {
        api('/auth/me')
            .then((data) => setUser(data.user))
            .catch(() => setUser(null))       // 401 just means "nobody"
            .finally(() => setChecking(false));
    }, []);
    async function updateProfile(fields) {
        const data = await api('/auth/me', { method: 'PATCH', body: fields });
        setUser(data.user); // every component reading useAuth() updates, navbar included
        return data.user;
    }
    async function login(email, password) {
        const data = await api('/auth/login', { method: 'POST', body: { email, password } });
        setUser(data.user);
        return data.user;
    }

    function register(fields) {
        return api('/auth/register', { method: 'POST', body: fields });
    }

    async function logout() {
        await api('/auth/logout', { method: 'POST' });
        setUser(null);
    }
    function sessionExpired() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, checking, login, register, logout, sessionExpired, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}