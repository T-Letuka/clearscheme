import pdfplumber
import os
import re
from lib.schemeMap import scheme_map
from lib.database import get_cached_benefits, cache_benefits



DATA_PATH = os.path.join(os.path.dirname(__file__), "../data/schemes")

BENEFIT_KEYWORDS = [
    # Diagnostic imaging
    "mri", "ct scan", "x-ray", "xray", "ultrasound", "mammogram",
    "colonoscopy", "endoscopy", "scan", "imaging", "radiology",
    # Benefit language
    "benefit", "limit", "cover", "rand", "co-payment", "copayment",
    "we pay", "you pay", "rate", "tariff", "threshold",
    # Hospital
    "hospital", "admission", "day hospital", "casualty", "icu",
    # Chronic & PMB
    "chronic", "pmb", "prescribed minimum", "oncology", "cancer",
    # GP & Specialist
    "general practitioner", "specialist", "consultation", "gp visit",
    # Dental & Other
    "dental", "optical", "mental health", "maternity", "pregnancy",
    # Scheme specific
    "discovery health rate", "dsp", "designated", "network",
    "medicine benefit", "day-to-day", "savings", "ingwe", 
    "bonitas", "momentum", "keycare"

    #all i could think of ...
]

def clean_text(text: str) -> str:
    text = re.sub(r'(?<=[A-Z]) (?=[A-Z])', '', text)
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'[^\x00-\x7F]+', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def is_relevant_page(text: str) -> bool:
    text_lower = text.lower()
    return any(keyword in text_lower for keyword in BENEFIT_KEYWORDS)

def extract_pdf_text(scheme: str, plan: str) -> str:
    try:
        # 1. Check DB cache first
        cached = get_cached_benefits(scheme, plan)
        if cached:
            print(f"✅ Cache hit: {scheme} - {plan}")
            return cached

        # 2. Cache miss — find PDF
        print(f"🔍 Cache miss: parsing PDF for {scheme} - {plan}")
        relative_path = scheme_map.get(scheme, {}).get(plan)

        if not relative_path:
            return "No benefit document found for this scheme and plan."

        pdf_path = os.path.join(DATA_PATH, relative_path)

        if not os.path.exists(pdf_path):
            return f"Benefit document not found: {pdf_path}"

        # 3. Extract only relevant pages
        extracted_text = ""
        skipped = 0
        with pdfplumber.open(pdf_path) as pdf:
            for i, page in enumerate(pdf.pages):
                text = page.extract_text()
                if text and is_relevant_page(text):
                    extracted_text += f"\n--- Page {i+1} ---\n"
                    extracted_text += text + "\n"
                else:
                    skipped += 1

        print(f"📄 Skipped {skipped} irrelevant pages")

        # 4. Clean
        extracted_text = clean_text(extracted_text)

        # 5. Cap at 15000 chars — cut at last full stop
        if len(extracted_text) > 15000:
            extracted_text = extracted_text[:15000]
            last_period = extracted_text.rfind('.')
            if last_period > 12000:
                extracted_text = extracted_text[:last_period + 1]

        # 6. Cache in DB
        cache_benefits(scheme, plan, extracted_text)
        print(f"💾 Cached: {scheme} - {plan} ({len(extracted_text)} chars)")

        return extracted_text

    except Exception as e:
        print(f"❌ PDF parse error: {e}")
        return "Could not read benefit document. Please try again."


if __name__ == "__main__":
    schemes_to_cache = [
        ("discovery", "KeyCare Core"),
        ("discovery", "Coastal Core"),
        ("discovery", "Executive"),
        ("bonitas", "BonStart"),
        ("bonitas", "BonEssential"),
        ("bonitas", "BonComplete"),
         ("bonitas", "Bonsave"),
        ("momentum", "Ingwe"),
        ("momentum", "Evolve"),
        ("momentum", "Summit"),
    ]

    print("🚀 Caching all scheme benefit PDFs...\n")
    for scheme, plan in schemes_to_cache:
        result = extract_pdf_text(scheme, plan)
        print(f"→ {scheme} {plan}: {len(result)} chars extracted\n")
    print("✅ All schemes cached!")