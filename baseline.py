import csv
import math
from pathlib import Path

from engine import predict


BASE = Path(__file__).resolve().parent


def load_requests(name):
    with (BASE / "data" / name).open(newline="", encoding="utf-8") as request_file:
        return list(csv.DictReader(request_file))


for request in load_requests("example_requests.csv"):
    result = predict(
        int(request["tenure_months"]),
        float(request["monthly_charges_usd"]),
    )
    assert 0 <= result["churn_probability"] <= 1
    assert math.isfinite(result["churn_probability"])

for invalid_values in [
    (-1, 60),
    (5, 501),
    (True, 20),
    (3, float("nan")),
    (10**1000, 20),
]:
    try:
        predict(*invalid_values)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input accepted")

print("Offline inference and invalid-input checks passed; no server started")
