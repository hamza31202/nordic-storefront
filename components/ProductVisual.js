export default function ProductVisual({ product, large = false }) {
  const { hue, symbol, name } = product;
  return (
    <svg
      className={large ? "product-visual large" : "product-visual"}
      viewBox="0 0 400 300"
      role="img"
      aria-label={`Illustration of ${name}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`g-${product.slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 45% 88%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 40% 68%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#g-${product.slug})`} />
      <circle cx="320" cy="60" r="90" fill={`hsl(${hue} 50% 96% / 0.55)`} />
      <circle cx="70" cy="260" r="110" fill={`hsl(${hue} 45% 55% / 0.25)`} />
      <text x="200" y="185" textAnchor="middle" fontSize="110" fill={`hsl(${hue} 35% 30%)`}>
        {symbol}
      </text>
    </svg>
  );
}
