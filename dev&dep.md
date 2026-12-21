# Project Development aur Deployment Guide

Ye guide is existing project ke actual code aur deployment setup par based hai. Isme assumption ke bajay inspected files ke according complete technical status diya gaya hai.

## 1. Project ka actual technology stack

| Area | Actual implementation |
|---|---|
| Backend API | Python + FastAPI |
| API server | Uvicorn, ASGI |
| Frontend UI | Streamlit (`ui.py`) |
| Portfolio frontend | React 19 + Vite + Tailwind CSS |
| Model format | JSON model artifact (`model/model.json`), Joblib nahi |
| Database | Koi database configured nahi hai |
| Flask | Project mein Flask nahi hai |
| Deployment | Docker, Docker Compose, GitHub Actions, Render manifest |

**“Streamline” clarification:** project mein `streamline` package nahi hai. Actual tool **Streamlit** hai. `ui.py` alag Streamlit frontend hai jo FastAPI `/predict` endpoint ko call karta hai.

## 2. Existing functionality

Backend:

- `GET /health` service liveness return karta hai.
- `GET /ready` model status aur model version return karta hai.
- `POST /predict` churn probability aur prediction return karta hai.
- Pydantic strict validation extra fields, wrong types, range aur infinity ko reject karta hai.

Model:

- `engine.py` model load karta hai.
- Features `tenure_months` aur `monthly_charges_usd` hain.
- Input standardize, weighted sum aur sigmoid prediction calculate hota hai.
- Model request par baar-baar load nahi hota; module import par ek baar load hota hai.

User interfaces:

- Streamlit UI API se prediction result, loading/error aur validation error dikhata hai.
- React portfolio sirf active UI hai; iske baad unusable React demo components remove kar diye gaye hain.

Database:

- Koi SQL/ORM package, table, schema, migration ya database connection project mein nahi hai.
- MySQL ke references sirf portfolio text mein hain; wo implemented database nahi hain.

## 3. Request flow

### Streamlit flow

1. Student `ui.py` par tenure aur charges enter karta hai.
2. Streamlit `POST http://localhost:8000/predict` body bhejta hai.
3. FastAPI Pydantic se validate karta hai.
4. `engine.predict()` JSON model ka calculation karta hai.
5. FastAPI JSON response deta hai.
6. Streamlit success/error state render karta hai.

### React flow

1. Vite browser mein React portfolio serve karta hai.
2. Current portfolio tenant/churn API ko call nahi karta.
3. Portfolio aur FastAPI/Streamlit do alag interfaces hain.

## 4. Audit table

| File | Current responsibility | Identified problem | Action |
|---|---|---|---|
| `api.py` | FastAPI app, model, schemas, endpoints | Minimal logging only; Flask assumption wrong | FastAPI kept; ValueError handling present |
| `app/main.py` | `api.app` ko package entrypoint deta hai | File small and redundant but valid | Production entrypoint retained |
| `engine.py` | JSON model load and prediction | Uses JSON, not Joblib | Kept with input/model validation |
| `ui.py` | Streamlit prediction UI | API URL environment variable used | Improved error handling already present |
| `baseline.py` | Offline validation | Formatting poor | Cleaned and verification passed |
| `tests/test_week1.py` | API tests | `httpx2` warning in local environment | Tests pass; dependency warning can be addressed later |
| `src/Profile.jsx` | Active portfolio | No inactive demo imports needed | Kept |
| `src/App.jsx` | Mounts Profile | Had many commented demo imports | Cleaned |
| `src/components/*` | Old React exercises | Not imported by active app | Deleted |
| `src/pages/*` | Old React exercises | Not imported by active app | Deleted |
| `src/First.jsx`, `Second.jsx`, `Student.jsx` | Old demo components | Not active | Deleted |
| `src/assets/*` | Old demo assets | Not referenced | Deleted |
| `public/data.json` | Old demo JSON | Not referenced | Deleted |
| `package.json` | Frontend dependencies | React router, slider, prop-types unused | Removed |
| `requirements.txt` | Full Python dependency set | Pytest/httpx included for runtime | Kept because tests and client package are used |
| `Dockerfile` | API container | Correct ASGI setup | Retained |
| `Dockerfile.ui` | Streamlit container | Installs packages at build | Retained |
| `docker-compose.yml` | Local API + UI services | API_URL set to Docker DNS | Retained |
| `render.yaml` | API deployment | UI not declared | API only is correct; UI separate |

## 5. React cleanup jo execute hua

Deleted scope:

- `src/components/*`
- `src/pages/*`
- `src/First.jsx`
- `src/Second.jsx`
- `src/Student.jsx`
- unused `src/assets/*`
- unused `public/data.json`
- unused `src/App.css`

Preserved:

- `src/App.jsx`
- `src/Profile.jsx`
- `src/main.jsx`
- `src/index.css`
- `public/favicon.svg`
- `public/icons.svg`
- `public/images/*`

Package cleanup:

- Removed `react-router-dom`
- Removed `react-simple-image-slider`
- Removed `prop-types`

### NPM dependency verification

Dependencies cleanup ke baad `npm audit fix` chalaya gaya aur audit clean hai:

```powershell
npm audit --omit=dev
npm run build
```

Linux/macOS:

```bash
npm audit --omit=dev
npm run build
```

Future mein vulnerability aaye to report ke mutabik compatible update karein; arbitrary major upgrades avoid karein.

## 6. Folder structure

Actual structure:

```text
project/
├── app/main.py         # ASGI app entrypoint
├── api.py              # FastAPI app, schemas, routes
├── engine.py           # Model loading and prediction
├── ui.py               # Streamlit UI
├── predict.py          # Offline CLI
├── baseline.py         # Offline validation
├── model/model.json    # Trusted local model artifact
├── data/example_requests.csv
├── tests/test_week1.py
├── src/                # Active React portfolio
├── public/             # Public static portfolio assets
├── requirements.txt    # Full local/test dependencies
├── requirements-api.txt# API-only dependencies
├── requirements-ui.txt # Streamlit UI dependencies
├── Dockerfile          # API image
├── Dockerfile.ui       # Streamlit image
├── docker-compose.yml
├── render.yaml
├── .env                # Local non-secret defaults; gitignored
├── .env.example
└── dev&dep.md
```

Clear entry points:

- API: `app.main:app`
- Offline CLI: `predict.py`
- Streamlit: `ui.py`
- React: `src/main.jsx`

## 7. Environment configuration

Local `.env` aur safe `.env.example` project root mein hain. Fresh clone mein example se local copy banayein:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

Current actual variables:

- `API_URL`: Streamlit UI ka FastAPI base URL.
- `MODEL_PATH`: optional absolute or project-relative trusted JSON model path.

Local defaults:

- API URL defaults to `http://localhost:8000`.
- Model defaults to `model/model.json`, then fallback `model.json`.
- Compose UI container uses Docker service DNS `http://api:8000`; host `.env` ka `localhost` container networking mein use nahi hota.

Verification:

```powershell
$env:API_URL="http://localhost:8000"
$env:MODEL_PATH="model/model.json"
python predict.py 12 70
```

`python-dotenv` project dependency hai; application root `.env` se values load karta hai. Hosting par dashboard environment variables use karein; secret values ko `.env.example` mein na likhein. Is application ko `SECRET_KEY`, DB credentials ya CORS list nahi chahiye: auth, database, aur browser-to-API call implement nahi hain.

## 8. API integration

### `GET /health`

Success:

```json
{"status":"ok"}
```

### `GET /ready`

Success:

```json
{"status":"ready","model_version":"toy-churn-1"}
```

### `POST /predict`

Request:

```json
{"tenure_months":12,"monthly_charges_usd":70}
```

Success:

```json
{
  "churn_probability": 0.2640546060728515,
  "prediction": 0,
  "model_version": "toy-churn-1"
}
```

Validation errors:

- Missing field: `422`
- Wrong type: `422`
- Extra field: `422`
- Negative/range overflow: `422`
- Infinity/NaN: `422`

## 9. Database status

No database exists in this project. New database introduce mat karein unless a user/account/prediction persistence requirement add ho. Aise case mein only then database, schema, migrations aur connection configuration approved karo.

## 10. Joblib aur model status

This project **Joblib serialize nahi karta**. Yeh JSON model artifact use karta hai. Joblib package add karna unnecessary hai.

Model verification:

```powershell
python baseline.py
python predict.py 12 70
python -m pytest -q
```

Expected:

- Baseline invalid and valid values pass.
- Prediction JSON show kare.
- 15 tests pass.

Model replace karne par `required fields`, feature order aur dimensions validate hote hain. `toy-churn-1` koi validated real-world churn model nahi hai.

## 11. Streamlit integration

### Start locally

Terminal 1:

```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Terminal 2:

```powershell
$env:API_URL="http://localhost:8000"
python -m streamlit run ui.py --server.port 8501
```

Open:

- API docs: `http://localhost:8000/docs`
- Streamlit: `http://localhost:8501`

Linux/macOS:

```bash
export API_URL=http://localhost:8000
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
python -m streamlit run ui.py --server.port 8501
```

## 12. React portfolio integration

React portfolio and churn API aren’t currently connected. That is intentional and should stay unchanged unless viva/project requirement explicitly asks an in-page prediction form.

Local React:

```powershell
npm install
npm run dev
```

Open Vite output URL, normally `http://localhost:5173`.

Production build:

```powershell
npm run build
npm run preview
```

## 13. Uvicorn and server choice

Application ASGI hai, so Uvicorn correct hai. Flask/WSGI middleware unnecessary hai.

- Local: `uvicorn app.main:app`
- Container: same command on `0.0.0.0:8000`
- Streamlit: separate service on `8501`
- Production platform: Uvicorn Docker process is suitable if host supports container.

## 14. Docker

Build/run API:

```powershell
docker build -t churn-api .
docker run --rm -p 8000:8000 churn-api
```

Build/run both:

```powershell
docker compose up --build
```

Verify:

- API: `http://localhost:8000/health`
- UI: `http://localhost:8501`

Stop:

```powershell
docker compose down
```

## 15. Testing checklist

| Test | Command/action | Expected | Actual |
|---|---|---|---|
| Offline valid/invalid checks | `python baseline.py` | pass | Pass |
| Valid prediction | `python predict.py 12 70` | valid JSON | Pass |
| API unit tests | `python -m pytest -q` | all pass | 22 pass |
| React production build | `npm run build` | dist generated | Pass |
| React dependencies | `npm audit --omit=dev` | no known vulnerabilities | 0 vulnerabilities |
| API health | GET `/health` | `200 {"status":"ok"}` | Pass locally and on Render |
| API ready | GET `/ready` | `200` ready | Pass locally and on Render |
| API valid prediction | POST `/predict` | `200` JSON | Pass locally and on Render |
| API invalid input | POST extra/range/NaN | `422` | Tests passed |
| Streamlit UI | `AppTest` valid + unreachable API | success/error visible | Pass |
| Live Streamlit UI | HTTP HEAD request | HTTP 200 | Pass |
| Docker Compose config | `docker compose config` | valid config | Pass |
| API Docker image | `docker build -t churn-api-verify:local .` | image builds | Pass |
| UI Docker image | `docker build -f Dockerfile.ui -t churn-ui-verify:local .` | image builds | Pass |
| Docker end-to-end | isolated Compose project | UI can call API | Pass; UI container reached API, both containers healthy |
| Database/CORS | check actual architecture | no DB; no browser-origin API request | Not applicable; assessment documented |

## 16. Deployment with Render

This repository already has `render.yaml` for API container deployment. Existing public URLs are documented in `README.md`:

- API: `https://churn-prediction-api-mdjw.onrender.com`
- Streamlit: `https://soham-ui.onrender.com`

The new FastAPI service and the Streamlit service are deployed on Render's Free plan. The API `/health`, `/ready`, and valid `/predict` endpoints returned successfully; the public Streamlit app returned a prediction using the new API. Free instances can spin down after inactivity, delaying the first request. GitHub triggered a successful Vercel Production deployment for the pushed commit. Its unique deployment URL redirects to Vercel SSO, but the project's stable production alias `https://soham-gamma.vercel.app` is public and serves the portfolio. No SSO policy was weakened.

Render API settings:

1. GitHub repository connect/redeploy.
2. Root directory: repository root.
3. Dockerfile: `./Dockerfile`.
4. Health check: `/health`.
5. Port: `8000`.
6. Secrets: none required for current toy model.
7. Optional `MODEL_PATH` only if model is located elsewhere.

Expected Render start:

```text
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Streamlit separate service:

1. Use a separate Render Web Service.
2. Dockerfile: `./Dockerfile.ui`.
3. Set `API_URL=https://churn-prediction-api-mdjw.onrender.com`.
4. Expose port `8501`.

React portfolio ko separately publish karna ho to static site build command `npm ci && npm run build`, publish directory `dist` use karein. Portfolio abhi churn API call nahi karta.

Render is the practical existing fit because this repository already uses Docker and has a Render blueprint; the JSON artifact is small and there is no database. Render free-tier availability, sleep behavior, quotas, and pricing change over time, so check the current dashboard before committing. Railway can also run the containers; a VPS adds server maintenance, TLS, updates, monitoring, and firewall work without a current project need.

Do not assume public dashboard options are newer than documented. Hosting UI names should be verified in the account.

## 17. Deployment verification

PowerShell:

```powershell
Invoke-RestMethod "https://churn-prediction-api-mdjw.onrender.com/health"
Invoke-RestMethod "https://churn-prediction-api-mdjw.onrender.com/ready"

$body = '{"tenure_months":12,"monthly_charges_usd":70}'
Invoke-RestMethod -Method Post -Uri "https://churn-prediction-api-mdjw.onrender.com/predict" `
  -ContentType "application/json" -Body $body
```

Linux/macOS:

```bash
curl -s https://churn-prediction-api-mdjw.onrender.com/health
curl -s https://churn-prediction-api-mdjw.onrender.com/ready
curl -s -X POST https://churn-prediction-api-mdjw.onrender.com/predict \
  -H "Content-Type: application/json" \
  -d '{"tenure_months":12,"monthly_charges_usd":70}'
```

## 18. Ready-to-use AI prompts

### Prompt A: Python code cleaning

```text
Review all Python files in this project. Preserve existing behavior. Clean formatting,
duplicate code, unused variables/imports and exception handling. Keep the FastAPI,
Uvicorn, Streamlit and JSON model architecture. Do not add Flask, Joblib, databases or
new business logic. Run baseline.py and pytest after every change.
```

### Prompt B: FastAPI API cleaning

```text
Review api.py and app/main.py. Preserve GET /health, GET /ready and POST /predict.
Keep Pydantic strict validation and consistent JSON responses. Improve only error
handling and response status correctness. Verify all existing tests and add focused
tests only for behavior introduced or fixed.
```

### Prompt C: React cleaning

```text
Keep src/App.jsx, src/Profile.jsx, src/main.jsx and src/index.css only. Do not re-add
inactive demo components. Remove only unreferenced imports/dependencies. Preserve the
portfolio UI and run npm run build.
```

### Prompt D: Model integration cleaning

```text
Inspect engine.py and model/model.json. Keep JSON model loading, but add only justified
validation and environment-based model path support. Do not retrain or replace the toy
model. Keep it loaded once. Run baseline.py and pytest.
```

### Prompt E: Dependency cleaning

```text
Compare requirements.txt and requirements-api.txt against actual imports. Do not
upgrade packages arbitrarily. Remove duplicates or unused packages only if their imports
and Docker/runtime usage confirm removal is safe. Preserve test dependencies.
```

## 19. Security and remaining risks

- `.env` is ignored and `.env.example` is committed.
- No secrets are currently committed or required.
- Never commit a real `.env`.
- Docker API container runs as non-root.
- Docker Streamlit container runs as non-root.
- Model loading accepts local trusted JSON only.
- Public deployment should still serve HTTPS through Render.
- CORS is not configured because the Streamlit server calls the API server-side; the independent React portfolio currently makes no API request.
- React profile contains placeholder `your-email@gmail.com`; replace with the real public email only if desired.
- LinkedIn/GitHub links are generic placeholders and should be reviewed.
- One local Starlette deprecation warning recommends a future TestClient/httpx migration; current tests pass and no package change was made without compatibility testing.

## 20. Final verification

- [x] Existing functionality preserved.
- [x] React demo/unrelated components removed.
- [x] Package dependencies cleaned for removed components.
- [x] NPM vulnerabilities resolved; audit reports 0 vulnerabilities.
- [x] Baseline formatting cleaned.
- [x] Environment template created.
- [x] Secrets/`.env` ignored.
- [x] Database status verified: none used.
- [x] Model loading and prediction verified locally.
- [x] Local API server workflow verified on port `8000`.
- [x] Live API health and prediction verified on Render.
- [x] Live Streamlit service returned HTTP 200.
- [x] Streamlit success and API-unreachable error states verified with AppTest.
- [x] Docker Compose config and API/UI image builds verified.
- [x] Isolated Docker end-to-end workflow verified.
- [x] CORS need assessed: not needed for current server-to-server Streamlit flow.
- [x] Existing Render API/UI availability re-tested.
- [x] Changes committed and pushed to `main`; GitHub Actions CI succeeded.
- [x] Production deployment record created for the pushed commit.
- [x] Public access verified through stable production domain `https://soham-gamma.vercel.app` (HTTP 200 and portfolio content).
- [ ] Unique per-deployment preview URL remains SSO-protected; this is intentional and not required for public production access.
- [x] New Render Free API service deployed and verified; Streamlit's `API_URL` updated and redeployed.
- [x] NPM advisories resolved.

### Actual test results

- `python baseline.py`: passed
- `python predict.py 12 70`: returned `toy-churn-1` prediction JSON
- `python -m pytest -q`: 22 passed
- `npm run build`: passed
- `npm run lint`: passed
- `npm audit --omit=dev`: 0 vulnerabilities
- `python -m compileall -q api.py app engine.py predict.py baseline.py ui.py tests`: passed
- `docker compose config`: passed
- API and Streamlit Docker images: build passed
- Isolated Docker Compose: API health/prediction and Streamlit-to-API network call passed
- Streamlit AppTest: success state and unreachable API error state passed
- Local API: `/health` and valid `/predict` verified
- Render API: `/health`, `/ready`, and valid `/predict` verified
- Render Streamlit: HTTP 200 verified
- `npm audit --omit=dev`: no vulnerabilities
- GitHub Actions CI for commit `965b7107da3c62aacc42b76b659a63d82d28c880`: success
- GitHub deployment status: success; unique deployment URL returns HTTP 302 to SSO
- Vercel stable production alias: `https://soham-gamma.vercel.app` returned HTTP 200 and rendered the portfolio

Updated code is pushed; Vercel Production and both Render Free services are deployed. The per-deployment Vercel preview URL requires SSO, while the stable public production alias is accessible. The new Render API's health, readiness, prediction, and Streamlit-to-API flow were verified. Render Free instances may spin down after inactivity.
