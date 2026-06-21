function riskLevel(score) {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export default function TransactionQueue({ transactions, selectedId, onSelect }) {
  return (
    <div className="queue-panel">
      <div className="queue-header">
        <h2>Alert Queue</h2>
        <span className="queue-count">{transactions.length} cases</span>
      </div>
      <div className="queue-list">
        {transactions.map((txn) => {
          const tier = riskLevel(txn.risk_score);
          return (
            <div
              key={txn.id}
              className={`queue-item ${tier} ${selectedId === txn.id ? "selected" : ""}`}
              onClick={() => onSelect(txn.id)}
            >
              <div className={`risk-chip ${tier}`}>{txn.risk_score.toFixed(0)}</div>
              <div className="queue-item-body">
                <div className="queue-item-top">
                  <span className="txn-id">#{txn.id}</span>
                  <span className="txn-amount">${txn.amount.toFixed(2)}</span>
                </div>
                <div className="queue-item-bottom">
                  <span>{txn.risk_factors.length} signal{txn.risk_factors.length !== 1 ? "s" : ""}</span>
                  <span className={`status-tag ${txn.status}`}>{txn.status}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}