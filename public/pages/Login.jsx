import { Link } from 'react-router-dom';
import '../css/auth.css';

// Plain HTML form, no real authentication yet. Labels are tied to inputs with
// htmlFor/id so screen readers and clicking the label both work.
export default function Login() {
  return (
    <main className="page auth">
      <h1 className="section-title">Login</h1>

      <div className="auth__layout">
        <form className="auth__form" onSubmit={(e) => e.preventDefault()}>
          <h2>Welcome back</h2>

          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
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
