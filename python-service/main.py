from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import os
from dotenv import load_dotenv

# Load Environment Variables
load_dotenv()

app = FastAPI(title="COLLEGIA AI Core", version="1.0.0")

# --- Data Models ---
class MailSummaryRequest(BaseModel):
    email_text: str
    context: Optional[str] = None

class MarketPriceRequest(BaseModel):
    description: str
    category: str
    condition: str

class AttendanceRequest(BaseModel):
    subject: str
    current_attendance: float
    total_classes: int

# --- Endpoints ---

@app.get("/health")
def health_check():
    return {"status": "online", "service": "COLLEGIA AI Core"}

@app.post("/ai/summarize-mail")
async def summarize_mail(request: MailSummaryRequest):
    """
    Summarizes college emails and extracts deadlines using LLM.
    """
    # Mock Response for now (until we connect OpenAI/Gemini)
    return {
        "summary": "This email announces the End Semester Exam schedule. Dates are 15th-25th May.",
        "deadlines": ["15 May 2026", "25 May 2026"],
        "priority": "HIGH",
        "category": "ACADEMIC"
    }

@app.post("/ai/market-price")
async def recommend_price(request: MarketPriceRequest):
    """
    Predicts optimal selling price for marketplace items.
    """
    return {
        "recommended_price": 450,
        "confidence": 0.85,
        "reasoning": "Based on 'Good' condition for 'Electronics', similar items sold for ₹400-₹500."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
