import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_explanation(risk_factors: list[str], risk_score: float, status: str) -> str:
    factors_text = "; ".join(risk_factors)

    prompt = f"""You are a fraud analyst assistant. Given the following risk signals detected on a transaction, write a single, concise sentence (max 30 words) explaining why this transaction was flagged, in plain language a fraud analyst can scan quickly. Do not repeat the raw signal list verbatim, synthesize it into a natural explanation.

Risk score: {risk_score}/100
Risk signals detected: {factors_text}

Write only the explanation sentence, nothing else."""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=80,
            temperature=0.4,
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"Unable to generate explanation: {str(e)}"