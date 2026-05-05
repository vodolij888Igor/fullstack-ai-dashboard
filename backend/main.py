from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Fullstack AI Dashboard API",
    description="Placeholder task analysis for portfolio demo — no external AI calls.",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeTaskRequest(BaseModel):
    task: str = Field(..., min_length=1, description="Business task or inquiry text")
    business_context: str = Field(
        default="",
        description="Optional context about the business",
    )


class AnalyzeTaskResponse(BaseModel):
    summary: str
    priority: str
    recommended_action: str
    suggested_tool: str


def _placeholder_analysis(task: str, business_context: str) -> AnalyzeTaskResponse:
    """Deterministic placeholder logic — swap for LLM / agents later."""
    text = f"{task} {business_context}".lower()

    if any(k in text for k in ("pricing", "quote", "cost", "demo")):
        return AnalyzeTaskResponse(
            summary="Customer is interested in pricing and demo scheduling.",
            priority="high",
            recommended_action="Send pricing information and offer a demo call.",
            suggested_tool="crm_follow_up",
        )
    if any(k in text for k in ("bug", "error", "broken", "down")):
        return AnalyzeTaskResponse(
            summary="Technical issue reported; triage and route to engineering.",
            priority="high",
            recommended_action="Acknowledge receipt, log ticket, and escalate to support tier 2.",
            suggested_tool="support_ticketing",
        )
    if any(k in text for k in ("contract", "renew", "legal")):
        return AnalyzeTaskResponse(
            summary="Legal or renewal-related request detected.",
            priority="medium",
            recommended_action="Route to account manager and legal review if needed.",
            suggested_tool="contract_workflow",
        )

    return AnalyzeTaskResponse(
        summary=f"Task noted: {task[:120]}{'…' if len(task) > 120 else ''}",
        priority="medium",
        recommended_action="Review details and assign to the appropriate owner within one business day.",
        suggested_tool="task_router",
    )


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/analyze-task", response_model=AnalyzeTaskResponse)
def analyze_task(body: AnalyzeTaskRequest) -> AnalyzeTaskResponse:
    return _placeholder_analysis(body.task.strip(), body.business_context.strip())
