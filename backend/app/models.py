from pydantic import BaseModel
from datetime import datetime

class Transaction(BaseModel):
    id: str
    amount: float
    velocity_24h: int          # number of transactions in last 24h
    geo_mismatch: bool         # IP/location differs from account's typical pattern
    new_device: bool           # unrecognized device used
    account_age_days: int
    merchant_risk: str         # "low", "medium", "high"
    time_anomaly: bool         # transaction at unusual hour for this account
    timestamp: datetime
    status: str = "pending"    # pending, confirmed, escalated, dismissed
    is_actually_fraud: bool = False   # ground truth, hidden from analyst, used for eval only

class ScoredTransaction(Transaction):
    risk_score: float
    risk_factors: list[str]    # human-readable list of what drove the score
    explanation: str = ""      # filled in by Groq later