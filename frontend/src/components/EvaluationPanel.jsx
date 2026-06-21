import { useEffect, useState } from "react";
import { getEvaluation } from "../api";

export default function EvaluationPanel() {
  const [threshold, setThreshold] = useState(50);
  const [evalData, setEvalData] = useState(null);

  useEffect(() => {
    getEvaluation(threshold).then(setEvalData);
  }, [threshold]);

  return (
    <div className="eval-panel">
      <h2>Model Tuning</h2>
      <p className="eval-subtitle">Adjust the risk threshold to see the precision/recall trade-off.</p>

      <div className="threshold-slider">
        <label>Threshold: {threshold}</label>
        <input
          type="range"
          min="0"
          max="100"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
        />
      </div>

      {evalData && (
        <div className="eval-metrics">
          <div className="metric">
            <span className="metric-value">{(evalData.precision * 100).toFixed(0)}%</span>
            <span className="metric-label">Precision</span>
          </div>
          <div className="metric">
            <span className="metric-value">{(evalData.recall * 100).toFixed(0)}%</span>
            <span className="metric-label">Recall</span>
          </div>
          <div className="metric">
            <span className="metric-value">{(evalData.f1_score * 100).toFixed(0)}%</span>
            <span className="metric-label">F1 Score</span>
          </div>
          <div className="metric">
            <span className="metric-value">{evalData.flagged_count}</span>
            <span className="metric-label">Flagged</span>
          </div>
        </div>
      )}
    </div>
  );
}