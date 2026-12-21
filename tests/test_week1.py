import json

from fastapi.testclient import TestClient
import pytest

from api import app
from engine import MODEL_PATH, _load_model, predict


client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_ready():
    response = client.get("/ready")
    assert response.status_code == 200
    assert response.json()["status"] == "ready"
    assert response.json()["model_version"]


@pytest.mark.parametrize(
    ("payload", "expected_status"),
    [
        ({"tenure_months": 12, "monthly_charges_usd": 70}, 200),
        ({"tenure_months": 0, "monthly_charges_usd": 0}, 200),
        ({"tenure_months": 120, "monthly_charges_usd": 500}, 200),
        ({"tenure_months": "12", "monthly_charges_usd": 70}, 422),
        ({"tenure_months": True, "monthly_charges_usd": 70}, 422),
        ({"tenure_months": 12, "monthly_charges_usd": "70"}, 422),
        ({"tenure_months": 12, "monthly_charges_usd": True}, 422),
        ({"tenure_months": 12}, 422),
        ({"tenure_months": 12, "monthly_charges_usd": 70, "extra": True}, 422),
        ({"tenure_months": -1, "monthly_charges_usd": 70}, 422),
        ({"tenure_months": 12, "monthly_charges_usd": 501}, 422),
    ],
)
def test_prediction_validation(payload, expected_status):
    response = client.post("/predict", json=payload)
    assert response.status_code == expected_status
    if expected_status == 200:
        body = response.json()
        assert 0 <= body["churn_probability"] <= 1
        assert body["prediction"] in (0, 1)
        assert body["model_version"]


def test_infinity_rejected():
    response = client.post(
        "/predict",
        content='{"tenure_months":12,"monthly_charges_usd":Infinity}',
        headers={"content-type": "application/json"},
    )
    assert response.status_code == 422


def test_missing_payload_rejected():
    response = client.post("/predict", json={})
    assert response.status_code == 422


def test_model_artifact_loads_with_expected_feature_contract():
    model = _load_model(MODEL_PATH)
    assert model["features"] == ["tenure_months", "monthly_charges_usd"]


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("scale", [24, 0]),
        ("weights", [0.1, float("nan")]),
        ("bias", float("inf")),
        ("threshold", 1.5),
        ("version", ""),
    ],
)
def test_invalid_model_artifact_is_rejected(tmp_path, field, value):
    artifact = json.loads(MODEL_PATH.read_text(encoding="utf-8"))
    artifact[field] = value
    artifact_path = tmp_path / "model.json"
    artifact_path.write_text(json.dumps(artifact), encoding="utf-8")

    with pytest.raises(RuntimeError):
        _load_model(artifact_path)


def test_oversized_integer_is_rejected_as_invalid_input():
    with pytest.raises(ValueError, match="finite numbers"):
        predict(10**1000, 20)
