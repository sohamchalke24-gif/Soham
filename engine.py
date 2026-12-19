import json
import math
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model" / "model.json"
if not MODEL_PATH.exists():
    MODEL_PATH = BASE_DIR / "model.json"


def _load_model():
    with MODEL_PATH.open("r", encoding="utf-8") as model_file:
        model = json.load(model_file)

    required = {"version", "features", "mean", "scale", "weights", "bias", "threshold"}
    missing = required.difference(model)
    if missing:
        raise RuntimeError(f"Model artifact is missing fields: {sorted(missing)}")
    if model["features"] != ["tenure_months", "monthly_charges_usd"]:
        raise RuntimeError("Model feature order is invalid")
    if not all(len(model[field]) == 2 for field in ("mean", "scale", "weights")):
        raise RuntimeError("Model artifact dimensions are invalid")
    if any(value == 0 for value in model["scale"]):
        raise RuntimeError("Model preprocessing scale cannot contain zero")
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
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError("Inputs must be finite numbers")
        if not math.isfinite(value):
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
