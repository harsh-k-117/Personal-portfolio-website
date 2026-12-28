from fastapi import FastAPI

app = FastAPI(
    title="Portfolio AI API",
    description="RAG-powered assistant for my portfolio",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Portfolio AI backend is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
