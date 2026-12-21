import os

import requests
import streamlit as st
from dotenv import load_dotenv

load_dotenv()

API_URL = os.environ.get("API_URL", "http://localhost:8000")

st.title("Churn prediction demo")
st.caption("Educational model. Replace this toy artifact with a validated trained model.")

tenure = st.number_input(
    "Tenure months",
    min_value=0,
    max_value=120,
    value=12,
    step=1,
)
charges = st.number_input(
    "Monthly charges USD",
    min_value=0.0,
    max_value=500.0,
    value=70.0,
)

if st.button("Predict", type="primary"):
    try:
        with st.spinner("Getting prediction..."):
            response = requests.post(
                f"{API_URL.rstrip('/')}/predict",
                json={
                    "tenure_months": int(tenure),
                    "monthly_charges_usd": float(charges),
                },
                timeout=10,
            )
        response.raise_for_status()
        result = response.json()
        label = "Likely to churn" if result["prediction"] == 1 else "Likely to stay"
        st.success(label)
        st.metric("Churn probability", f"{result['churn_probability']:.2%}")
        st.caption(f"Model version: {result['model_version']}")
    except requests.HTTPError as exc:
        detail = exc.response.json().get("detail") if exc.response is not None else None
        st.error(detail or "The API rejected the input.")
    except requests.RequestException:
        st.error(f"Could not reach the API at {API_URL}.")
    except (KeyError, ValueError, TypeError):
        st.error("The API returned an unexpected response.")
