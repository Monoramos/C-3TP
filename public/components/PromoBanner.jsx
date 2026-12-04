import '../css/promo.css';

// Static flip-clock look. The numbers are placeholders: a live countdown would
// need JavaScript, which this phase avoids.
const tiles = [
  { value: '02', label: 'Days' },
  { value: '14', label: 'Hours' },
  { value: '36', label: 'Mins' },
];

export default function PromoBanner() {
  return (
    <aside className="promo">
      <p className="promo__text">Eco-friendly packaging on every order. Sale ends soon!</p>
      <div className="promo__clock" aria-label="Sale countdown">
        {tiles.map((t) => (
          <div className="promo__tile" key={t.label}>
            <strong>{t.value}</strong>
            <span>{t.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
