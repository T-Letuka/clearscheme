from fastapi import APIRouter
from pydantic import BaseModel
from lib.parsePdf import extract_pdf_text
from lib.prompts import benefits_prompt
import anthropic
import os

router = APIRouter()
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

class ExplainRequest(BaseModel):
    scheme: str
    plan: str
    question: str

@router.post("/explain")
async def explain_benefits(body: ExplainRequest):
    try:
        # 1. Get real benefit text from DB
        benefit_text = extract_pdf_text(body.scheme, body.plan)

        # 2. Build prompt with real data
        prompt = benefits_prompt(
            plan=body.plan,
            question=body.question,
            extracted_benefits=benefit_text
        )

        # 3. Call Claude
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=1024,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        # 4. Extract response
        response = next(
            block.text for block in message.content
            if block.type == "text"
        )

        return {
            "success": True,
            "scheme": body.scheme,
            "plan": body.plan,
            "question": body.question,
            "answer": response
        }

    except Exception as e:
        print(f"Explain route error: {e}")
        return {
            "success": False,
            "error": "Something went wrong. Please try again."
        }