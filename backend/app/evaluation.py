from app.models import ScoredTransaction

def evaluate_at_threshold(transactions: list[ScoredTransaction], threshold: float) -> dict:
    true_positives = 0
    false_positives = 0
    true_negatives = 0
    false_negatives = 0

    for txn in transactions:
        flagged = txn.risk_score >= threshold
        actual = txn.is_actually_fraud

        if flagged and actual:
            true_positives += 1
        elif flagged and not actual:
            false_positives += 1
        elif not flagged and actual:
            false_negatives += 1
        else:
            true_negatives += 1

    precision = true_positives / (true_positives + false_positives) if (true_positives + false_positives) > 0 else 0
    recall = true_positives / (true_positives + false_negatives) if (true_positives + false_negatives) > 0 else 0
    f1 = (2 * precision * recall) / (precision + recall) if (precision + recall) > 0 else 0

    return {
        "threshold": threshold,
        "true_positives": true_positives,
        "false_positives": false_positives,
        "true_negatives": true_negatives,
        "false_negatives": false_negatives,
        "precision": round(precision, 3),
        "recall": round(recall, 3),
        "f1_score": round(f1, 3),
        "flagged_count": true_positives + false_positives,
    }