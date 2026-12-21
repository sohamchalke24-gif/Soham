import json
import math
import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

_configured_model_path = os.environ.get("MODEL_PATH")
MODEL_PATH = Path(_configured_model_path) if _configured_model_path else BASE_DIR / "model" / "model.json"
if not MODEL_PATH.is_absolute():
    MODEL_PATH = BASE_DIR / MODEL_PATH
if _configured_model_path is None and not MODEL_PATH.exists():
    fallback_path = BASE_DIR / "model.json"
    if fallback_path.exists():
        MODEL_PATH = fallback_path


def _is_finite_number(value):
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return False
    try:
        return math.isfinite(value)
    except OverflowError:
        return False


def _load_model(model_path=MODEL_PATH):
    with model_path.open("r", encoding="utf-8") as model_file:
        model = json.load(model_file)

    required = {"version", "features", "mean", "scale", "weights", "bias", "threshold"}
    if not isinstance(model, dict):
        raise RuntimeError("Model artifact must be a JSON object")
    missing = required.difference(model)
    if missing:
        raise RuntimeError(f"Model artifact is missing fields: {sorted(missing)}")
    if model["features"] != ["tenure_months", "monthly_charges_usd"]:
        raise RuntimeError("Model feature order is invalid")
    if not all(
        isinstance(model[field], list)
        and len(model[field]) == 2
        and all(
            _is_finite_number(value)
            for value in model[field]
        )
        for field in ("mean", "scale", "weights")
    ):
        raise RuntimeError("Model artifact dimensions are invalid")
    if any(value <= 0 for value in model["scale"]):
        raise RuntimeError("Model preprocessing scales must be positive")
    for field in ("bias", "threshold"):
        value = model[field]
        if not _is_finite_number(value):
            raise RuntimeError(f"Model artifact field {field} must be finite")
    if not 0 <= model["threshold"] <= 1:
        raise RuntimeError("Model prediction threshold must be between 0 and 1")
    if not isinstance(model["version"], str) or not model["version"]:
        raise RuntimeError("Model artifact version must be a non-empty string")
    return model


MODEL = _load_model()


def sigmoid(value):
    if value >= 0:
        return 1.0 / (1.0 + math.exp(-value))
    exponential = math.exp(value)
    return exponential / (1.0 + exponential)


def predict(tenure_months, monthly_charges_usd):
    values = [tenure_months, monthly_charges_usd]
    for value in values:
        if not _is_finite_number(value):
            raise ValueError("Inputs must be finite numbers")
    if not 0 <= tenure_months <= 120:
        raise ValueError("tenure_months must be between 0 and 120")
    if not 0 <= monthly_charges_usd <= 500:
        raise ValueError("monthly_charges_usd must be between 0 and 500")

    z = MODEL["bias"] + sum(
        weight * (value - mean) / scale
        for weight, value, mean, scale in zip(
            MODEL["weights"], values, MODEL["mean"], MODEL["scale"]
        )
    )
    probability = sigmoid(z)
    return {
        "churn_probability": probability,
        "prediction": int(probability >= MODEL["threshold"]),
        "model_version": MODEL["version"],
    }
