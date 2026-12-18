/**
 * @file client/src/components/PromoBanner.jsx
 * @brief Displays the storefront promotion and its sale countdown.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// import '../css/promo.css';

// // Static flip-clock look. The numbers are placeholders: a live countdown would
// // need JavaScript, which this phase avoids.
// const tiles = [
//   { value: '02', label: 'Days' },
//   { value: '14', label: 'Hours' },
//   { value: '36', label: 'Mins' },
// ];

// export default function PromoBanner() {
//   return (
//     <aside className="promo">
//       <p className="promo__text">Eco-friendly packaging on every order. Sale ends soon!</p>
//       <div className="promo__clock" aria-label="Sale countdown">
//         {tiles.map((t) => (
//           <div className="promo__tile" key={t.label}>
//             <strong>{t.value}</strong>
//             <span>{t.label}</span>
//           </div>
//         ))}
//       </div>
//     </aside>
//   );
// }

import { useState, useEffect } from 'react';
import '../css/promo.css';

// Pick the real sale end date with the team
const SALE_END = new Date('2026-12-15T23:59:59');

/**
 * @brief Calculates the remaining sale time, clamped to zero after the deadline.
 * @return The remaining days, hours, minutes, and seconds, plus a completion flag.
 */
function getTimeLeft() {
  const ms = Math.max(0, SALE_END - Date.now()); // never below 0
  return {
    days: Math.floor(ms / 86400000),           // ms in a day
    hours: Math.floor(ms / 3600000) % 24,      // leftover hours
    mins: Math.floor(ms / 60000) % 60,         // leftover minutes
    secs: Math.floor(ms / 1000) % 60,          // leftover seconds
    done: ms === 0,
  };
}

/**
 * @brief Pads a countdown value to at least two digits.
 * @param n Countdown value to format.
 * @return The zero-padded string.
 */
const pad = (n) => String(n).padStart(2, '0');

/**
 * @brief Renders the packaging message and shows the sale countdown while it is active.
 * @return The promotional banner.
 */
export default function PromoBanner() {
  const [left, setLeft] = useState(getTimeLeft);

  /**
   * @brief Starts the countdown timer when the banner mounts.
   * @return The cleanup callback that stops the interval.
   */
  useEffect(() => {
    /** @brief Refreshes the remaining sale time once per second. */
    const id = setInterval(() => setLeft(getTimeLeft()), 1000);
    return /** @brief Stops the timer during effect cleanup. */ () => clearInterval(id);
  }, []); // [] = only start one timer, when the banner first appears

  if (left.done) {
    return (
      <aside className="promo">
        <p className="promo__text">Eco-friendly packaging on every order.</p>
      </aside>
    );
  }

  const tiles = [
    { value: pad(left.days), label: 'Days' },
    { value: pad(left.hours), label: 'Hours' },
    { value: pad(left.mins), label: 'Mins' },
    { value: pad(left.secs), label: 'Secs' },
  ];

  return (
    <aside className="promo">
      <p className="promo__text">Eco-friendly packaging on every order. Sale ends soon!</p>
      <div className="promo__clock" aria-label="Sale countdown">
        {tiles.map(/** @brief Renders the value and label for one countdown tile. */ (t) => (
          <div className="promo__tile" key={t.label}>
            <strong>{t.value}</strong>
            <span>{t.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
