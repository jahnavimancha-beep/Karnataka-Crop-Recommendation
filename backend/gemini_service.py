
import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Load API key
PROJECT_ROOT = Path(__file__).resolve().parents[1]
load_dotenv(PROJECT_ROOT / ".env")

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")

client = genai.Client(api_key=API_KEY)

MODEL_NAME = "gemini-3.1-flash-lite"


def generate_farmer_answer(question, retrieved_context):
    """
    Generate a simple farming answer using only
    the information retrieved from the knowledge base.
    """

    prompt = f"""
You are Green Guide, an agricultural assistant
helping farmers in Karnataka.

FARMER QUESTION:
{question}

RETRIEVED AGRICULTURAL INFORMATION:
{retrieved_context}


INSTRUCTIONS:
1. Answer ONLY the exact question asked by the farmer.
2. Use ONLY the retrieved agricultural information.
3. Select only information directly relevant to the farmer's question.
4. Do not include unrelated sections, even if they appear in the retrieved information.
5. If the question is about weeds, discuss only weed management.
6. If the question is about irrigation, discuss only irrigation.
7. If the question is about fertilizers, discuss only fertilizer management.
8. Do not add seed treatment, nursery, harvesting or other topics unless specifically asked.
9. If the retrieved information does not answer the question, clearly say so.
10. Answer in the same language used in the question.
11. Use simple language suitable for farmers in Karnataka.
12. Do not invent fertilizer quantities, pesticide doses, irrigation schedules or other agricultural facts.
13. Do not mention BM25, Gemini or internal systems.
14. Keep the answer focused and concise.
Write a helpful answer for the farmer.
"""

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )

        if response.text:
            return response.text.strip()

        return "Sorry, I could not generate an answer. Please try again."

    except Exception as error:
        print("Gemini generation error:", error)
        return None
