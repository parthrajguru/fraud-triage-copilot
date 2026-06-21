import { useEffect, useState } from "react";
import { getTransactions } from "./api";
import TransactionQueue from "./components/TransactionQueue";
import TransactionDetail from "./components/TransactionDetail";
import EvaluationPanel from "./components/EvaluationPanel";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("queue");

  useEffect(() => {
    getTransactions()
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleStatusChange = (updatedTxn) => {
    setTransactions((prev) => prev.map((t) => (t.id === updatedTxn.id ? updatedTxn : t)));
  };

  const selectedTransaction = transactions.find((t) => t.id === selectedId);

  if (loading) {
    return <div className="app-loading">Initializing signal feed...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-title">
          <span className="live-dot"></span>
          <div>
            <h1>Fraud Triage Copilot</h1>
            <span className="subtitle">Live signal monitoring</span>
          </div>
        </div>
        <div className="view-toggle">
          <button className={view === "queue" ? "active" : ""} onClick={() => setView("queue")}>
            Queue
          </button>
          <button className={view === "eval" ? "active" : ""} onClick={() => setView("eval")}>
            Model Tuning
          </button>
        </div>
      </header>

      <main className="app-main">
        {view === "queue" ? (
          <>
            <TransactionQueue transactions={transactions} selectedId={selectedId} onSelect={setSelectedId} />
            <TransactionDetail transaction={selectedTransaction} onStatusChange={handleStatusChange} />
          </>
        ) : (
          <div className="eval-view-wrapper">
            <EvaluationPanel />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;