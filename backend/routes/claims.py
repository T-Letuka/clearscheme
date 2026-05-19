from fastapi import APIRouter
from pydantic import BaseModel
from lib.prompts import claims_prompt
import anthropic
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

class ClaimsRequest(BaseModel):
    rejection_content: str
    scheme: str | None = None
    plan: str | None = None

@router.post("/claims")
async def translate_claim(body: ClaimsRequest):
    try:
        # Build prompt
        prompt = claims_prompt(
            rejection_content=body.rejection_content,
            scheme=body.scheme or "Unknown scheme",
            plan=body.plan or "Unknown plan"
        )

        # Call Claude
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2048,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        # Extract response
        response = next(
            block.text for block in message.content
            if block.type == "text"
        )

        return {
            "success": True,
            "answer": response
        }

    except Exception as e:
        print(f"Claims route error: {e}")
        return {
            "success": False,
            "error": "Something went wrong. Please try again."
        }
 