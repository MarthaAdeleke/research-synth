from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import auth, projects, sources, themes, findings, recommendations, exports, jobs

app = FastAPI(
    title="ResearchSynth API",
    description="AI-powered UX research synthesis platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(projects.router, prefix="/api/v1/projects", tags=["projects"])
app.include_router(sources.router, prefix="/api/v1/sources", tags=["sources"])
app.include_router(themes.router, prefix="/api/v1/themes", tags=["themes"])
app.include_router(findings.router, prefix="/api/v1/findings", tags=["findings"])
app.include_router(recommendations.router, prefix="/api/v1/recommendations", tags=["recommendations"])
app.include_router(exports.router, prefix="/api/v1/export", tags=["export"])
app.include_router(jobs.router, prefix="/api/v1/jobs", tags=["jobs"])


@app.get("/api/v1/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}
