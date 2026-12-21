# End-to-End AI Deployment Capstone

This repository contains an educational churn-prediction project with offline inference, a FastAPI REST API, a Streamlit UI, a separate React/Vite portfolio, Docker Compose, GitHub Actions, and a Render API blueprint.

The included `toy-churn-1` model is for demonstration only. It is not a validated real-world churn model.

## Actual technology choices

- API: FastAPI (ASGI), served by Uvicorn
- Model artifact: validated JSON at `model/model.json`
- Prediction implementation: `engine.py`
- Demo UI: Streamlit at `ui.py`
- Portfolio: React + Vite under `src/`
- Database: none configured or required by current features
- Flask and Joblib: not used

## Local setup

Python 3.10+ and Node.js are required.

```powershell
Copy-Item .env.example .env
python -m pip install -r requirements.txt
python baseline.py
python predict.py 12 70
python -m pytest -q
```

`.env` supports `API_URL` for the Streamlit UI and optional `MODEL_PATH` for a local trusted JSON model. Do not commit `.env`; `.env.example` is safe to commit.

## Start API and Streamlit

Terminal 1:

```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Terminal 2:

```powershell
python -m streamlit run ui.py --server.port 8501
```

- API docs: `http://localhost:8000/docs`
- Streamlit UI: `http://localhost:8501`
- Health: `http://localhost:8000/health`
- Readiness: `http://localhost:8000/ready`

Example request:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/predict" -ContentType "application/json" -Body '{"tenure_months":12,"monthly_charges_usd":70}'
```

## React portfolio

The React portfolio is independent of the churn API.

```powershell
npm ci
npm run dev
npm run build
```

Vite prints a local development URL. Production static assets are generated in `dist/`.

## Docker

Build and run both services:

```powershell
docker compose up --build
```

- API: `http://localhost:8000`
- Streamlit: `http://localhost:8501`

To use alternate host ports:

```powershell
$env:API_PORT="18000"
$env:UI_PORT="18501"
docker compose up --build
```

Stop only this Compose project:

```powershell
docker compose down
```

## CI

GitHub Actions workflow `.github/workflows/ci.yml` installs Python dependencies, executes offline checks, and runs pytest on pushes and pull requests.

## Render deployment

`render.yaml` deploys the FastAPI Docker service. Configure the repository root, Dockerfile, and `/health` health check. For a separate Streamlit service, use `Dockerfile.ui` and set `API_URL` to the public API origin.

Verified public URLs:

- Portfolio: https://soham-gamma.vercel.app
- API: https://churn-prediction-api-mdjw.onrender.com
- Streamlit: https://soham-ui.onrender.com
- API docs: https://churn-prediction-api-mdjw.onrender.com/docs

The API and Streamlit services are deployed on Render's Free plan. Free instances can spin down after inactivity, delaying the first request. Hosting limits and pricing can change; confirm current settings in the dashboard. No deployment credentials belong in the repository.

## Model replacement

Use the expected feature order `tenure_months`, `monthly_charges_usd` and the schema documented in `MODEL_CARD.md`. The artifact is loaded once when the application starts and validated. Never load untrusted serialized model files. Do not claim real-world value until a trained model has been evaluated and validated.

See [dev&dep.md](./dev&dep.md) for the full audit, Hinglish development/testing guide, and deployment checklist.
