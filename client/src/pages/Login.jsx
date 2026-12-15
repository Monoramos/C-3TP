import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Plain HTML form, no real authentication yet. Labels are tied to inputs with
// htmlFor/id so screen readers and clicking the label both work.
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [errors, setErrors] = useState([]);
  // Filled in when Register sent us here
  const justRegistered = location.state?.justRegistered;
  const registeredEmail = location.state?.email ?? '';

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
              {errors.map((m) => <li key={m}>{m}</li>)}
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
