/**
 * @file client/src/pages/Profile.jsx
 * @brief Displays the signed-in account and lets the customer edit profile details or sign out.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import PinCard from '../components/PinCard.jsx';
import { orders, savedSlugs } from '../data/user.js'; // still sample data
import { findProduct } from '../data/products.js';
import { useAuth } from '../context/AuthContext.jsx';
import '../css/auth.css';
import '../css/profile.css';

// SQLite gives "2026-12-15 08:00:00" in UTC; make it "December 2026"
/**
 * @brief Converts a UTC SQLite timestamp into a localized month and year.
 * @param sqliteDate Timestamp in SQLite’s date and time format.
 * @return The formatted membership date.
 */
function formatMonth(sqliteDate) {
  return new Date(sqliteDate.replace(' ', 'T') + 'Z')
    .toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/**
 * @brief Displays the current account and its editable profile details.
 * @return The profile view, a login redirect, or null while checking the session.
 */
export default function Profile() {
  const { user, checking, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState([]);
  const [savedMsg, setSavedMsg] = useState(false);

  // Hooks above, decisions below (Rules of Hooks, lesson 5)
  if (checking) return null;
  if (!user) return <Navigate to="/login" replace state={{ from: '/profile' }} />;

  const name = `${user.firstName} ${user.lastName}`;
  const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();
  const savedPins = savedSlugs.map(findProduct).filter(Boolean);

  /**
   * @brief Saves profile changes and displays a confirmation or validation error.
   * @param e Profile form submission event.
   * @return A promise that resolves after handling the submission.
   */
  async function handleSave(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await updateProfile(fields);
      setErrors([]);
      setEditing(false);
      setSavedMsg(true);
    } catch (err) {
      setErrors(err.errors ?? [err.message]);
    }
  }

  /**
   * @brief Signs the customer out and opens the login page.
   * @return A promise that resolves after sign-out and navigation.
   */
  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <main className="page profile">
      <h1 className="section-title">My account</h1>

      <div className="profile__layout">
        <aside className="profile__side">
          <div className="profile__avatar" aria-hidden="true">{initials}</div>
          <p className="profile__name">{name}</p>
          <p className="profile__since">Member since {formatMonth(user.memberSince)}</p>
          <nav aria-label="Account">
            <a href="#details">Account details</a>
            <a href="#orders">Order history</a>
            <a href="#saved">Saved pins</a>
            <button type="button" onClick={handleLogout}>Sign out</button>
          </nav>
        </aside>

        <div className="profile__content">
          <section id="details" className="profile__section">
            <h2>Account details</h2>

            {savedMsg && !editing && (
              <p className="auth__notice" role="status">Details saved.</p>
            )}

            {editing ? (
              <form className="auth__form" onSubmit={handleSave}>
                {errors.length > 0 && (
                  <ul className="auth__errors" role="alert">
                    {errors.map(/** @brief Renders a profile error. */ (m) => <li key={m}>{m}</li>)}
                  </ul>
                )}
                <label htmlFor="p-first">First name</label>
                <input id="p-first" name="firstName" type="text" defaultValue={user.firstName} required />

                <label htmlFor="p-last">Last name</label>
                <input id="p-last" name="lastName" type="text" defaultValue={user.lastName} required />

                <label htmlFor="p-email">Email</label>
                <input id="p-email" name="email" type="email" defaultValue={user.email} required />

                <label htmlFor="p-address">Shipping address</label>
                <textarea id="p-address" name="address" rows="3" maxLength="200"
                  defaultValue={user.address} placeholder={'Street\nCity, State ZIP'} />

                <div className="auth__actions">
                  <button type="submit" className="btn">Save</button>
                  <button type="button" className="btn btn--outline"
                    onClick={
                      /** @brief Closes the editor and clears form errors. */
                      () => { setEditing(false); setErrors([]); }
                    }>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <dl className="profile__details">
                  <div><dt>Name</dt><dd>{name}</dd></div>
                  <div><dt>Email</dt><dd>{user.email}</dd></div>
                  <div>
                    <dt>Shipping address</dt>
                    <dd>
                      {user.address
                        ? user.address.split('\n').map(
                          /** @brief Renders one address line and its line break. */
                          (line, i) => <span key={i}>{line}<br /></span>
                        )
                        : 'No address yet.'}
                    </dd>
                  </div>
                </dl>
                <button type="button" className="btn btn--outline"
                  onClick={
                    /** @brief Opens the editor and clears the previous save confirmation. */
                    () => { setEditing(true); setSavedMsg(false); }
                  }>
                  Edit details
                </button>
              </>
            )}
          </section>

          <section id="orders" className="profile__section">
            <h2>Order history</h2>
            <p className="profile__sample">Sample orders: real ones appear once checkout exists.</p>
            {/* ...the orders table stays exactly as it is... */}
          </section>

          <section id="saved" className="profile__section">
            <h2>Saved pins</h2>
            <p className="profile__sample">Sample pins: saving favorites isn't built yet.</p>
            {/* ...the saved list stays, using savedPins instead of saved... */}
          </section>
        </div>
      </div>
    </main>
  );
}
