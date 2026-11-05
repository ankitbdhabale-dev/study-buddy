import os
from dotenv import load_dotenv
from google import genai

# Load environment variables from .env
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("Error: GEMINI_API_KEY is not set in the .env file.")
    exit(1)

client = genai.Client(api_key=api_key)

print("Fetching available models for your Gemini API key...\n")
for model in client.models.list():
    # Only display generative models or clean name
    print(f"- {model.name}")
