import random
import uuid
from datetime import datetime, timedelta
from app.models import Transaction

MERCHANT_RISK_LEVELS = ["low", "medium", "high"]

def generate_transaction(force_high_risk: bool = False) -> Transaction:
    if force_high_risk:
        return Transaction(
            id=str(uuid.uuid4())[:8],
            amount=round(random.uniform(800, 5000), 2),
            velocity_24h=random.randint(6, 15),
            geo_mismatch=True,
            new_device=True,
            account_age_days=random.randint(1, 20),
            merchant_risk="high",
            time_anomaly=True,
            timestamp=datetime.now() - timedelta(minutes=random.randint(0, 600)),
            is_actually_fraud=True,
        )

    return Transaction(
        id=str(uuid.uuid4())[:8],
        amount=round(random.uniform(5, 1200), 2),
        velocity_24h=random.randint(0, 5),
        geo_mismatch=random.random() < 0.15,
        new_device=random.random() < 0.2,
        account_age_days=random.randint(15, 2000),
        merchant_risk=random.choice(MERCHANT_RISK_LEVELS),
        time_anomaly=random.random() < 0.1,
        timestamp=datetime.now() - timedelta(minutes=random.randint(0, 600)),
        is_actually_fraud=False,
    )

def generate_queue(total: int = 25, high_risk_ratio: float = 0.2) -> list[Transaction]:
    high_risk_count = int(total * high_risk_ratio)
    queue = [generate_transaction(force_high_risk=True) for _ in range(high_risk_count)]
    queue += [generate_transaction() for _ in range(total - high_risk_count)]
    random.shuffle(queue)
    return queue