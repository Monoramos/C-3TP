import { Link } from 'react-router-dom';
import '../css/auth.css';
import '../css/register.css';

// Shares its look with Login (css/auth.css). Validation is handled by the
// browser: required, type="email" and minLength all block a bad submit.
export default function Register() {
  return (
    <main className="page auth register">
      <h1 className="section-title">Create account</h1>

      <form className="auth__form" onSubmit={(e) => e.preventDefault()}>
        <div className="register__names">
          <div>
            <label htmlFor="reg-first">First name</label>
            <input id="reg-first" type="text" name="firstName" autoComplete="given-name" required />
          </div>
          <div>
            <label htmlFor="reg-last">Last name</label>
            <input id="reg-last" type="text" name="lastName" autoComplete="family-name" required />
          </div>
        </div>

        <label htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />

        <label htmlFor="reg-password">Password</label>
        <input
          id="reg-password"
          type="password"
          name="password"
          autoComplete="new-password"
          minLength="8"
          aria-describedby="reg-password-hint"
          required
        />
        <small id="reg-password-hint" className="register__hint">At least 8 characters.</small>

        <label htmlFor="reg-confirm">Confirm password</label>
        <input
          id="reg-confirm"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          minLength="8"
          required
        />

        <div className="register__checks">
          <label htmlFor="reg-news">
            <input id="reg-news" type="checkbox" name="newsletter" />
            Send me news about new pins
          </label>
          <label htmlFor="reg-terms">
            <input id="reg-terms" type="checkbox" name="terms" required />
            I agree to the terms and privacy policy
          </label>
        </div>

        <button type="submit" className="btn">Create account</button>
      </form>

      <p className="register__alt">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </main>
  );
}
