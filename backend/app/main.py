from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.data import generate_queue
from app.scoring import score_transaction
from app.evaluation import evaluate_at_threshold
from app.groq_service import generate_explanation

app = FastAPI(title="Fraud Triage Copilot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

queue_cache = []

@app.on_event("startup")
def load_queue():
    global queue_cache
    raw_queue = generate_queue(total=25, high_risk_ratio=0.2)
    queue_cache = [score_transaction(t) for t in raw_queue]
    queue_cache.sort(key=lambda t: t.risk_score, reverse=True)

@app.get("/")
def root():
    return {"status": "Fraud Triage Copilot API is running", "docs": "/docs"}

@app.get("/api/transactions")
def get_transactions():
    return queue_cache

@app.get("/api/transactions/{txn_id}")
def get_transaction(txn_id: str):
    for txn in queue_cache:
        if txn.id == txn_id:
            return txn
    return {"error": "Transaction not found"}

@app.post("/api/transactions/{txn_id}/action")
def update_status(txn_id: str, action: str):
    for txn in queue_cache:
        if txn.id == txn_id:
            txn.status = action
            return txn
    return {"error": "Transaction not found"}

@app.get("/api/evaluation")
def get_evaluation(threshold: float = 50.0):
    return evaluate_at_threshold(queue_cache, threshold)

@app.get("/api/transactions/{txn_id}/explain")
def explain_transaction(txn_id: str):
    for txn in queue_cache:
        if txn.id == txn_id:
            if not txn.explanation:
                txn.explanation = generate_explanation(txn.risk_factors, txn.risk_score, txn.status)
            return {"id": txn.id, "explanation": txn.explanation}
    return {"error": "Transaction not found"}
