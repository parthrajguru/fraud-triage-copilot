from app.models import Transaction, ScoredTransaction

WEIGHTS = {
    "amount": 20,
    "velocity": 20,
    "geo_mismatch": 20,
    "new_device": 15,
    "account_age": 10,
    "merchant_risk": 10,
    "time_anomaly": 5,
}

def score_transaction(txn: Transaction) -> ScoredTransaction:
    score = 0
    factors = []

    if txn.amount > 500:
        score += WEIGHTS["amount"]
        factors.append(f"High transaction amount (${txn.amount:.2f})")

    if txn.velocity_24h >= 5:
        score += WEIGHTS["velocity"]
        factors.append(f"Unusual transaction velocity ({txn.velocity_24h} txns in 24h)")

    if txn.geo_mismatch:
        score += WEIGHTS["geo_mismatch"]
        factors.append("Location doesn't match account's typical pattern")

    if txn.new_device:
        score += WEIGHTS["new_device"]
        factors.append("Unrecognized device used")

    if txn.account_age_days < 30:
        score += WEIGHTS["account_age"]
        factors.append(f"New account ({txn.account_age_days} days old)")

    if txn.merchant_risk == "high":
        score += WEIGHTS["merchant_risk"]
        factors.append("High-risk merchant category")
    elif txn.merchant_risk == "medium":
        score += WEIGHTS["merchant_risk"] / 2
        factors.append("Medium-risk merchant category")

    if txn.time_anomaly:
        score += WEIGHTS["time_anomaly"]
        factors.append("Transaction occurred at an unusual hour for this account")

    if not factors:
        factors.append("No significant risk signals detected")

    return ScoredTransaction(**txn.model_dump(), risk_score=round(score, 1), risk_factors=factors)