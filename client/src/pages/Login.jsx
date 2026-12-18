/**
 * @file client/src/pages/Login.jsx
 * @brief Renders the sign-in form and directs customers to their next page after login.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/**
 * @brief Renders the login form, registration confirmation, and sign-in errors.
 * @return The sign-in page view.
 */
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [errors, setErrors] = useState([]);
  // Filled in when Register sent us here
  const justRegistered = location.state?.justRegistered;
  const registeredEmail = location.state?.email ?? '';

  /**
   * @brief Submits the credentials and opens the intended page or shows sign-in errors.
   * @param e Login form submission event.
   * @return A promise that resolves after handling the submission.
   */
  async function handleSubmit(e) {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await login(email, password);
      navigate(location.state?.from ?? '/shop'); // demo step 1 starts here
    } catch (err) {
      setErrors(err.errors);
    }
  }
  return (
    <main className="page auth">
      <h1 className="section-title">Login</h1>

      <div className="auth__layout">
        <form className="auth__form" onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          {justRegistered && errors.length === 0 && (
            <p className="auth__notice" role="status">Account created. Sign in to continue.</p>
          )}
          {errors.length > 0 && (
            <ul className="auth__errors" role="alert">
              {errors.map(/** @brief Renders one sign-in error as a list item. */ (m) => <li key={m}>{m}</li>)}
            </ul>
          )}

          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={registeredEmail}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />

          <div className="auth__row">
            <label className="auth__remember" htmlFor="login-remember">
              <input id="login-remember" type="checkbox" name="remember" />
              Remember me
            </label>
            <a href="#" className="auth__forgot">Forgot password?</a>
          </div>

          <button type="submit" className="btn">Sign in</button>
        </form>

        <aside className="auth__new">
          <h2>New here?</h2>
          <p>Create an account to track orders, save your favorite pins and check out faster.</p>
          <Link to="/register" className="btn btn--outline">Create account</Link>
        </aside>
      </div>
    </main>
  );
}
