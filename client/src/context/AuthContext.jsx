/**
 * @file client/src/context/AuthContext.jsx
 * @brief Shares the current account and authentication actions across the React app.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

/**
 * @brief Loads the current session and provides account state and authentication actions.
 * @param children React descendants that use the authentication context.
 * @return The authentication provider wrapping its children.
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true); // true until /me answers

    /** @brief Checks the existing session when the provider mounts. */
    useEffect(() => {
        api('/auth/me')
            .then(/** @brief Stores the public account returned by the session check. */ (data) => setUser(data.user))
            .catch(/** @brief Clears the account after a failed session check. */ () => setUser(null))
            .finally(/** @brief Marks the initial session check complete. */ () => setChecking(false));
    }, []);

    /**
     * @brief Saves profile changes and refreshes the account in context.
     * @param fields First name, last name, email, and shipping address.
     * @return A promise resolving to the updated public account.
     */
    async function updateProfile(fields) {
        const data = await api('/auth/me', { method: 'PATCH', body: fields });
        setUser(data.user); // every component reading useAuth() updates, navbar included
        return data.user;
    }

    /**
     * @brief Signs in with credentials and stores the returned account in context.
     * @param email Account email address.
     * @param password Account password.
     * @return A promise resolving to the signed-in public account.
     */
    async function login(email, password) {
        const data = await api('/auth/login', { method: 'POST', body: { email, password } });
        setUser(data.user);
        return data.user;
    }

    /**
     * @brief Submits a new account registration.
     * @param fields First name, last name, email, and password.
     * @return A promise resolving to the registration response containing the public account.
     */
    function register(fields) {
        return api('/auth/register', { method: 'POST', body: fields });
    }

    /**
     * @brief Ends the server session and clears the account in context.
     * @return A promise that resolves after the account state is cleared.
     */
    async function logout() {
        await api('/auth/logout', { method: 'POST' });
        setUser(null);
    }

    /**
     * @brief Clears the current account when a request detects an expired session.
     */
    function sessionExpired() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, checking, login, register, logout, sessionExpired, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * @brief Reads the account state and authentication actions from context.
 * @return The current authentication context value.
 */
export function useAuth() {
    return useContext(AuthContext);
}
