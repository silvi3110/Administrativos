from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import profesores, administrativos

app = FastAPI(
    title="BRISA API",
    description="Sistema Escolar BRISA - Backend API",
    version="1.0.0"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173"],  # Frontend SvelteKit
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(profesores.router, prefix="/api/v1/profesores", tags=["profesores"])
app.include_router(administrativos.router, prefix="/api/v1/administrativos", tags=["administrativos"])


@app.get("/")
async def root():
    return {"message": "BRISA API", "version": "1.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
