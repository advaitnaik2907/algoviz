import "./BrandLogo.css";

function BrandLogo({ size = 36, subtitle = "", centered = false }) {
  return (
    <div className={`algoviz-brand ${centered ? "algoviz-brand-centered" : ""}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="algoviz-brand-mark"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="#000000"
          stroke="#2C3480"
          strokeWidth="2.5"
        />
        <rect x="10" y="27" width="6" height="11" rx="2" fill="#2C3480" />
        <rect x="18" y="20" width="6" height="18" rx="2" fill="#5D67CE" />
        <rect x="26" y="13" width="6" height="25" rx="2" fill="#FFFFFF" />
        <path
          d="M13 21L21 13L29 18L36 10"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="13" cy="21" r="3" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="21" cy="13" r="3" fill="#2C3480" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="29" cy="18" r="3" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="36" cy="10" r="3.4" fill="#2C3480" stroke="#FFFFFF" strokeWidth="2" />
        <line
          x1="9"
          y1="39.5"
          x2="39"
          y2="39.5"
          stroke="#2C3480"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="algoviz-brand-text">
        <span className="algoviz-wordmark">
          Algo<span className="algoviz-wordmark-badge">Viz</span>
        </span>
        {subtitle && <span className="algoviz-brand-subtitle">{subtitle}</span>}
      </div>
    </div>
  );
}

export default BrandLogo;
