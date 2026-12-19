# Model Card

## Purpose

The repository ships with `toy-churn-1`, a hand-authored demonstration logistic function for educational deployment testing.

## Important limitation

It is not a trained, validated, or production churn model. It must not be presented as evidence of real customer retention.

## Inputs

| Feature | Type | Range |
|---|---|---|
| `tenure_months` | integer | 0 to 120 |
| `monthly_charges_usd` | number | 0 to 500 |

## Artifact

`model/model.json` contains:

- model version
- ordered feature names
- preprocessing means
- preprocessing scales
- logistic weights
- logistic bias
- prediction threshold

`engine.py` loads this artifact at startup and applies exact feature-order preprocessing.

## Replacement requirements

Before a real submission, replace the artifact with a model trained from the student's approved dataset. Record the training data source, split method, evaluation metrics, preprocessing pipeline, provenance, version, and known limitations. Retain the same API contract or update the Pydantic schema and tests together.

## Known limitations

- Synthetic educational coefficients
- No real validation dataset
- No fairness or bias analysis
- No real customer-data privacy evaluation
- No production calibration claims
