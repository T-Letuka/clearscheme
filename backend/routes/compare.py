from fastapi import APIRouter
from pydantic import BaseModel
from lib.prompts import comparator_prompt
import anthropic
import os
import json
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

class CompareRequest(BaseModel):
    age: int
    income_band: str
    family_size: int
    chronic_conditions: list[str]
    budget: str
    hospital_preference: str | None = None

@router.post("/compare")
async def compare_plans(body: CompareRequest):
    try:
        profile = f"""
Age: {body.age}
Income band: {body.income_band}
Family size: {body.family_size} members
Chronic conditions: {', '.join(body.chronic_conditions) if body.chronic_conditions else 'None'}
Monthly budget: {body.budget}
Hospital preference: {body.hospital_preference or 'No preference'}
        """

        prompt = comparator_prompt(profile=profile)

        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2048,
            messages=[{"role": "user", "content": prompt}]
        )

        raw = message.content[0].text.strip()

        # Clean any accidental markdown
        raw = raw.replace("```json", "").replace("```", "").strip()

        # Parse JSON
        data = json.loads(raw)

        return {
            "success": True,
            "data": data
        }

    except json.JSONDecodeError as e:
        print(f"JSON parse error: {e}")
        return {
            "success": False,
            "error": "Could not parse recommendations. Please try again."
        }
    except Exception as e:
        print(f"Compare route error: {e}")
        return {
            "success": False,
            "error": "Something went wrong. Please try again."
        }
   