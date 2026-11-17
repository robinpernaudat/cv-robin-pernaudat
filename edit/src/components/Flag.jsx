const STRIPE_H = 2 / 13;

function FrenchFlag() {
  return (
    <svg viewBox="0 0 3 2" width="14" height="10" aria-hidden="true" focusable="false">
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="1" width="1" height="2" fill="#FFFFFF" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </svg>
  );
}

function USFlag() {
  return (
    <svg viewBox="0 0 3 2" width="14" height="10" aria-hidden="true" focusable="false">
      <rect width="3" height="2" fill="#B22234" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
        <rect
          key={i}
          y={i * STRIPE_H}
          width="3"
          height={STRIPE_H}
          fill={i % 2 === 0 ? "#FFFFFF" : "#B22234"}
        />
      ))}
      <rect width="1" height="1" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <circle
            key={i}
            cx={0.25 + (i % 3) * 0.3333}
            cy={0.25 + Math.floor(i / 3) * 0.3333}
            r="0.09"
          />
        ))}
      </g>
    </svg>
  );
}

export default function Flag({ lang = "fr" }) {
  if (lang === "fr") {
    return <FrenchFlag />;
  }
  return <USFlag />;
}