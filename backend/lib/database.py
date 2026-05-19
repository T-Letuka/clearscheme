import os
from supabase import create_client
from dotenv import load_dotenv

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY")
)

def get_cached_benefits(scheme: str, plan: str) -> str | None:
    try:
        result = (
            supabase.table("scheme_benefits")
            .select("extracted_text")
            .eq("scheme", scheme)
            .eq("plan", plan)
            .execute()
        )
       
        if result.data and len(result.data) > 0:
            return result.data[0]["extracted_text"]
        return None
    except Exception as e:
        print(f"DB read error: {e}")
        return None

def cache_benefits(scheme: str, plan: str, text: str) -> None:
    try:
        supabase.table("scheme_benefits").upsert({
            "scheme": scheme,
            "plan": plan,
            "extracted_text": text,
        }).execute()
    except Exception as e:
        print(f"DB write error: {e}")