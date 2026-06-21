import { useEffect, useState } from "react";
import { getExplanation, updateStatus } from "../api";
import SignalMeter from "./SignalMeter";

export default function TransactionDetail({ transaction, onStatusChange }) {
  const [explanation, setExplanation] = useState("");
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (!transaction) return;
    setExplanation("");
    setLoadingExplanation(true);
    getExplanation(transaction.id)
      .then((data) => setExplanation(data.explanation))
      .catch(() => setExplanation("Could not load explanation."))
      .finally(() => setLoadingExplanation(false));
  }, [transaction]);

  if (!transaction) {
    return (
      <div className="detail-panel empty">
        <p>Select a case from the queue to review details.</p>
      </div>
    );
  }

  const handleAction = async (action) => {
    setActionLoading(true);
    try {
      const updated = await updateStatus(transaction.id, action);
      onStatusChange(updated);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="detail-panel">
      <div className="detail-header">
        <span className="detail-eyebrow">Case File</span>
        <div className="detail-header-row">
          <h2>#{transaction.id}</h2>
          <SignalMeter score={transaction.risk_score} />
        </div>
      </div>

      <div className="explanation-box">
        <span className="label">AI Summary</span>
        {loadingExplanation ? (
          <p className="muted">Generating explanation...</p>
        ) : (
          <p>{explanation}</p>
        )}
      </div>

      <div className="detail-grid">
        <div className="detail-field">
          <span className="label">Amount</span>
          <span>${transaction.amount.toFixed(2)}</span>
        </div>
        <div className="detail-field">
          <span className="label">Velocity (24h)</span>
          <span>{transaction.velocity_24h} txns</span>
        </div>
        <div className="detail-field">
          <span className="label">Account Age</span>
          <span>{transaction.account_age_days} days</span>
        </div>
        <div className="detail-field">
          <span className="label">Merchant Risk</span>
          <span>{transaction.merchant_risk}</span>
        </div>
      </div>

      <div className="risk-factors-box">
        <span className="label">Risk Signals</span>
        <ul>
          {transaction.risk_factors.map((factor, i) => (
            <li key={i}>{factor}</li>
          ))}
        </ul>
      </div>

      <div className="action-buttons">
        <button disabled={actionLoading} className="btn confirm" onClick={() => handleAction("confirmed")}>
          Confirm Fraud
        </button>
        <button disabled={actionLoading} className="btn escalate" onClick={() => handleAction("escalated")}>
          Escalate
        </button>
        <button disabled={actionLoading} className="btn dismiss" onClick={() => handleAction("dismissed")}>
          Dismiss
        </button>
      </div>
    </div>
  );
}