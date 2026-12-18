/**
 * @file client/src/pages/Home.jsx
 * @brief Builds the storefront landing page with categories, featured pins, and promotional sections.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Link } from 'react-router-dom';
import PinCard from '../components/PinCard.jsx';
import { siteImage,productImage } from '../data/images.js';
import { categories } from '../data/categories.js';
import { featuredProducts, productsInCategory } from '../data/products.js';
import '../css/home.css';

const benefits = [
  'Designed by hand',
  'Recycled materials',
  'Fast shipping',
  'Free gift wrap',
];

// Placeholder copy. Real customer reviews replace these later.
const reviews = [
  { name: 'Customer Name', text: 'Sample review text goes here. Short, warm and specific.' },
  { name: 'Customer Name', text: 'Sample review text goes here. Short, warm and specific.' },
  { name: 'Customer Name', text: 'Sample review text goes here. Short, warm and specific.' },
];

const comparison = [
  ['Packaging', 'Recycled and plastic-free', 'Plastic bag'],
  ['Backing card', 'Recycled paper', 'Virgin card'],
  ['Pin metal', 'Recycled alloy', 'New alloy'],
];

/**
 * @brief Renders the storefront landing page and its catalog and promotional sections.
 * @return The home page view.
 */
export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero__art" role="img" aria-label="Pins on a gray sweatshirt">
          {siteImage('hero') && <img src={siteImage('hero')} alt="" />}
        </div>
        <div className="hero__copy">
          <h1>Pins with personality</h1>
          <p>Small-batch enamel pins, made to be worn on bags, jackets and hats.</p>
          <Link to="/shop" className="btn">Shop all pins</Link>
        </div>
      </section>

      {/* Benefit strip */}
      <ul className="benefits">
        {benefits.map(/** @brief Renders one benefit in the storefront benefit strip. */ (b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      {/* Circular category grid */}
      <section className="section">
        <div className="section__inner">
          <h2 className="section-title">Shop by category</h2>
          <ul className="categories">
                        {categories.map(/** @brief Renders a category link with its image and product count. */ (c) => {
              // A dedicated category photo if one exists, otherwise the category's first pin
              const img =
                siteImage(`categories/${c.slug}`) ??
                productImage(productsInCategory(c.slug)[0]?.image);

              return (
                <li key={c.slug}>
                  <Link to={`/shop/${c.slug}`} className="category">
                    <span className="category__circle" style={{ background: c.tint }}>
                      {img && <img src={img} alt="" />}
                    </span>
                    <span className="category__name">{c.name}</span>
                    <span className="category__count">{productsInCategory(c.slug).length} items</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Featured pins */}
      <section className="section">
        <div className="section__inner">
          <h2 className="section-title">Featured pins</h2>
          <ul className="featured">
            {featuredProducts.map(/** @brief Renders a featured pin as a catalog card. */ (p) => (
              <li key={p.slug}>
                <PinCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="section" id="reviews">
        <div className="section__inner">
          <h2 className="section-title">Let customers speak for us</h2>
          <ul className="reviews">
            {reviews.map(/** @brief Renders one sample customer review. */ (r, i) => (
              <li key={i} className="review">
                <span className="review__stars" aria-label="5 out of 5 stars">★★★★★</span>
                <p>{r.text}</p>
                <strong>{r.name}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eco vs standard comparison */}
      <section className="section">
        <div className="section__inner">
          <h2 className="section-title">Eco pins vs standard pins</h2>
          <table className="compare">
            <thead>
              <tr>
                <th></th>
                <th>PinsR'us</th>
                <th>Standard</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(/** @brief Renders one product comparison row. */ ([label, ours, theirs]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{ours}</td>
                  <td>{theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Stickers cross-sell */}
      <section className="section cross-sell">
        <div className="section__inner cross-sell__inner">
          <span className="cross-sell__art" role="img" aria-label="Stickers">
            {siteImage('stickers') && <img src={siteImage('stickers')} alt="" />}
          </span>
          <div>
            <h2>Pair your pins with stickers</h2>
            <p>Matching designs for laptops, bottles and notebooks.</p>
            <Link to="/shop/stickers" className="btn">Shop stickers</Link>
          </div>
        </div>
      </section>

      {/* Newsletter. A plain HTML form: no JS in this phase. */}
      <section className="section newsletter">
        <div className="section__inner">
          <h2 className="section-title">Get creative with us</h2>
          <form className="newsletter__form" action="#" method="post">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" type="email" name="email" placeholder="Your email" required />
            <button type="submit" className="btn">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Black "Reviews" tab fixed to the right edge */}
      <a href="#reviews" className="reviews-tab">★ Reviews</a>
    </main>
  );
}
