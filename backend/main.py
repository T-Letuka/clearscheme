from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import explain,claims,compare,compliance,generator

app = FastAPI(title='ClearScheme API')

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(explain.router, prefix="/api")
app.include_router(claims.router, prefix="/api")
app.include_router(compare.router, prefix="/api")
@app.get("/")
def health_check():
    return {"status": "Clearscheme API is LIve"}