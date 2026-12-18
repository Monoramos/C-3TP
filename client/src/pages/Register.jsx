/**
 * @file client/src/pages/Register.jsx
 * @brief Renders the account-registration form and handles submission and validation feedback.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import '../css/auth.css';
import '../css/register.css';

// Shares its look with Login (css/auth.css). Validation is handled by the
// browser: required, type="email" and minLength all block a bad submit.
/**
 * @brief Renders the registration form with validation feedback and submission state.
 * @return The account-registration view.
 */
export default function Register() {
  const { register } = useAuth();                         // NEW (3)
  const navigate = useNavigate();                         // NEW (2)
  const [errors, setErrors] = useState([]);               // NEW (4)
  const [busy, setBusy] = useState(false);                // NEW (5)

  /**
   * @brief Checks password confirmation, registers the account, and redirects to login on success.
   * @param e Registration form submission event.
   * @return A promise that resolves after handling the submission.
   */
  async function handleSubmit(e) {                        // NEW (6)
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));

    if (form.password !== form.confirmPassword) {
      setErrors(['Passwords do not match.']);
      return;
    }

    setBusy(true);
    try {
      await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      });
      navigate('/login', { state: { email: form.email, justRegistered: true } });
    } catch (err) {
      setErrors(err.errors);
      setBusy(false);
    }
  }
  return (
    <main className="page auth register">
      <h1 className="section-title">Create account</h1>

      <form className="auth__form" onSubmit={handleSubmit}>{/* CHANGED (7) */}
        {errors.length > 0 && (                              /* NEW (8) */
          <ul className="auth__errors" role="alert">
            {errors.map(/** @brief Renders one registration error as a list item. */ (m) => <li key={m}>{m}</li>)}
          </ul>
        )}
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

        <button type="submit" className="btn" disabled={busy}>   {/* CHANGED (5) */}
          {busy ? 'Creating…' : 'Create account'}
        </button>
      </form>

      <p className="register__alt">                        {/* KEEP */}
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </main>
  );
}
