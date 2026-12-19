import logging

from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field
from starlette.requests import Request

from engine import MODEL, predict


logger = logging.getLogger("capstone_api")

app = FastAPI(
    title="Student deployment capstone",
    version=MODEL["version"],
    description="Local churn prediction API for the Week 1 packaging and API milestone.",
)


class Input(BaseModel):
    model_config = ConfigDict(extra="forbid")

    tenure_months: int = Field(strict=True, ge=0, le=120)
    monthly_charges_usd: float = Field(
        strict=True,
        ge=0,
        le=500,
        allow_inf_nan=False,
    )


class PredictionOutput(BaseModel):
    churn_probability: float = Field(ge=0, le=1)
    prediction: int
    model_version: str


@app.exception_handler(ValueError)
async def value_error_handler(request: Request, exc: ValueError):
    logger.warning("Prediction input rejected: %s", exc)
    return JSONResponse(status_code=422, content={"detail": str(exc)})


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/ready")
def readiness():
    return {"status": "ready", "model_version": MODEL["version"]}


@app.post("/predict", response_model=PredictionOutput)
def prediction(body: Input):
    return predict(body.tenure_months, body.monthly_charges_usd)
