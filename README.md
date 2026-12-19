# End-to-End AI Deployment Capstone

This project is a complete Week 1-4 starter: offline prediction, REST API, Streamlit UI, Docker containers, Compose setup, CI, and cloud deployment manifest. The included model is educational toy data and is not a validated real-world churn model.

## Week 1: Packaging and API

- Model artifact: `model/model.json`
- Preprocessing and inference: `engine.py`
- Offline CLI: `predict.py`
- Offline checks: `baseline.py`
- API package: `app/main.py`
- API implementation: `api.py`

Endpoints:

- `GET /health`: service liveness
- `GET /ready`: model readiness and version
- `POST /predict`: validated churn prediction

## Local setup

Python 3.10 or newer is required.

```powershell
python -m pip install -r requirements.txt
python baseline.py
python predict.py 12 70
python -m pytest -q
```

## Run the API

```powershell
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Open API docs at `http://localhost:8000/docs`.

Example prediction:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/predict" -ContentType "application/json" -Body '{"tenure_months":12,"monthly_charges_usd":70}'
```

## Week 2: Streamlit frontend

Run the API and frontend in separate terminals:

```powershell
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
python -m streamlit run ui.py --server.port 8501
```

Open `http://localhost:8501`. Set `API_URL` to use a hosted or remote API:

```powershell
$env:API_URL="http://localhost:8000"
```

The UI displays API errors and unreachable-server messages.

## Week 3: Docker

Build and run the API:

```powershell
docker build -t churn-api .
docker run --rm -p 8000:8000 churn-api
```

Build and run both services with Compose:

```powershell
docker compose up --build
```

- API: `http://localhost:8000`
- Streamlit: `http://localhost:8501`

Stop the containers:

```powershell
docker compose down
```

## Week 4: CI and deployment

Push this repository to GitHub to run `.github/workflows/ci.yml`. The workflow installs dependencies, runs offline checks, and executes tests on every push or pull request.

For Render:

1. Push the repository to GitHub.
2. Create a new Web Service or Blueprint in Render.
3. Select this repository.
4. Use `Dockerfile`, port `8000`, and health check `/health`.
5. Deploy and test the generated public URL.

`render.yaml` contains an API deployment blueprint. Deployment credentials and a public URL must be created by the student; they cannot be bundled in this repository.

For a public Streamlit service, deploy `Dockerfile.ui` as a second service and set `API_URL` to the public API URL.

## Model replacement

Replace `model/model.json` with your own trusted trained artifact and exact preprocessing metadata. Keep the feature order unchanged unless `engine.py` is updated and tests cover the new contract. The API must only load trusted local artifacts. Do not commit secrets or unsafe pickle/joblib files.

See `MODEL_CARD.md` for model limitations and replacement requirements.

## Deployed application

- Public API: https://soham-35g8.onrender.com
- API health: https://soham-35g8.onrender.com/health
- API documentation: https://soham-35g8.onrender.com/docs
- Public Streamlit UI: https://soham-ui.onrender.com
- GitHub repository: https://github.com/sohamchalke24-gif/Soham

The live API is running the included educational `toy-churn-1` artifact. Replace it with the user's validated trained model before presenting real retention predictions.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
