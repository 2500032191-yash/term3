from fastapi import FastAPI
import httpx

app = FastAPI()

SPRING_BOOT_URL = "http://localhost:8001/auth/signin"

@app.post("/authservice/signin")
async def signin(data: dict):
    async with httpx.AsyncClient() as client:
        response = await client.post(SPRING_BOOT_URL, json=data)
    return response.json()