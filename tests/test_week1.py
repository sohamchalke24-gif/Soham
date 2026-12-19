from fastapi.testclient import TestClient
import pytest

from api import app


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
