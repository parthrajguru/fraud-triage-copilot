function riskTier(score) {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

const BAR_HEIGHTS = [40, 65, 50, 80, 45, 70, 55, 90, 48, 75, 60, 85, 42, 68, 52, 78, 46, 72, 58, 88];

export default function SignalMeter({ score }) {
  const filled = Math.round((score / 100) * BAR_HEIGHTS.length);
  const tier = riskTier(score);

  return (
    <div className="signal-meter">
      <div className="signal-meter-bars">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className={`signal-bar ${i < filled ? `lit ${tier}` : ""}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="signal-meter-label">
        <span className={`signal-score ${tier}`}>{score.toFixed(0)}</span>
        <span className="signal-score-max">/100</span>
      </div>
    </div>
  );
}