import { Link } from 'react-router-dom';
import PinCard from '../components/PinCard.jsx';
import { user, orders, savedSlugs } from '../data/user.js';
import { findProduct } from '../data/products.js';
import '../css/profile.css';

export default function Profile() {
  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
  const saved = savedSlugs.map(findProduct).filter(Boolean);

  return (
    <main className="page profile">
      <h1 className="section-title">My account</h1>

      <div className="profile__layout">
        {/* Sidebar: jump links to the sections on this page */}
        <aside className="profile__side">
          <div className="profile__avatar" aria-hidden="true">{initials}</div>
          <p className="profile__name">{user.name}</p>
          <p className="profile__since">Member since {user.memberSince}</p>
          <nav aria-label="Account">
            <a href="#details">Account details</a>
            <a href="#orders">Order history</a>
            <a href="#saved">Saved pins</a>
            <Link to="/login">Sign out</Link>
          </nav>
        </aside>

        <div className="profile__content">
          <section id="details" className="profile__section">
            <h2>Account details</h2>
            <dl className="profile__details">
              <div>
                <dt>Name</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Shipping address</dt>
                <dd>
                  {user.address.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </dd>
              </div>
            </dl>
            <button type="button" className="btn btn--outline">Edit details</button>
          </section>

          <section id="orders" className="profile__section">
            <h2>Order history</h2>
            <table className="orders">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td data-label="Order">#{o.id}</td>
                    <td data-label="Date">{o.date}</td>
                    <td data-label="Items">{o.items}</td>
                    <td data-label="Total">${o.total}.00</td>
                    <td data-label="Status">
                      <span className={`status status--${o.status.toLowerCase()}`}>{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="saved" className="profile__section">
            <h2>Saved pins</h2>
            <ul className="profile__saved">
              {saved.map((p) => (
                <li key={p.slug}>
                  <PinCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
