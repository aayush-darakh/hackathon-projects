# 🦠 EpiWatch — Epidemic Intelligence Dashboard

> **CodeCure @ SPIRIT 2026 · IIT (BHU) Varanasi · Track C**  
> An AI-driven epidemic surveillance and forecasting platform that combines machine learning, epidemiological modeling, and real-time data to support smarter public health decisions.

---

## 📌 Overview

EpiWatch is a full-stack health-tech web application that transforms raw global disease data into actionable epidemic intelligence. It integrates three complementary AI/ML models — LSTM forecasting, XGBoost hotspot detection, and SEIR compartmental modeling — alongside a composite risk scoring engine to monitor, predict, and visualize the spread of infectious diseases across countries in real time.

The platform is designed for public health analysts, researchers, and policymakers who need fast, reliable insights without writing a single line of code.

---

## 🛠️ Tech Stack & Tools

| Layer | Technology |
|---|---|
| **Frontend / UI** | Streamlit, Custom CSS (Obsidian Intelligence Design System) |
| **Data Visualization** | Plotly Express, Plotly Graph Objects, Plotly Subplots |
| **Machine Learning** | TensorFlow/Keras (LSTM), XGBoost, Scikit-learn |
| **Epidemiological Modeling** | SciPy (SEIR ODE integration + curve fitting) |
| **Data Processing** | Pandas, NumPy |
| **Data Sources** | Johns Hopkins University (JHU) COVID-19 Dataset, Our World in Data (OWID) |
| **HTTP / APIs** | Requests |
| **Model Persistence** | Joblib |
| **Language** | Python 3.9+ |

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.9 or higher
- pip

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/epiwatch.git
cd epiwatch

# 2. (Recommended) Create a virtual environment
python -m venv venv
source venv/bin/activate        # macOS/Linux
venv\Scripts\activate           # Windows

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the app
streamlit run app.py
```

The app will open at `http://localhost:8501` in your browser.

### requirements.txt
```
streamlit
numpy
pandas
plotly
scipy
scikit-learn
xgboost
tensorflow
joblib
requests
```

> **Note:** TensorFlow is imported with a graceful fallback — the app runs even if TF is unavailable, with LSTM features disabled.

---

## ✨ Features

### 🔮 LSTM Forecasting (Tab 1)
- Deep learning time-series forecasting of new COVID-19 cases
- Per-country multi-step predictions using sliding window sequences
- Interactive forecast charts with confidence visualization

### 🗺️ XGBoost Hotspot Detection (Tab 2)
- Gradient-boosted classification to identify emerging disease hotspots
- Feature-engineered from growth rate, vaccination coverage, and healthcare capacity
- Country-level hotspot alerts with risk tier classification

### 📊 SEIR + Risk Score Engine (Tab 3)
- Differential equation-based SEIR compartmental model (Susceptible → Exposed → Infectious → Recovered)
- Parameters β, σ, γ fitted to real data using `scipy.optimize.curve_fit`
- Composite Risk Score (0–1) computed from:
  - 50% — Weekly growth rate (min-max scaled)
  - 25% — Vaccination rate (inverted)
  - 25% — Hospital beds per 1,000 (inverted)
- Risk tiers: **Low** (0–0.25) · **Moderate** (0.25–0.5) · **High** (0.5–0.75) · **Critical** (0.75–1.0)
- Global choropleth risk map
- Top 15 highest-risk countries bar chart

### 🌍 Global Overview & Comparison (Tab 4)
- Global COVID-19 daily new cases and 7-day rolling average
- Country-level metric comparison (cases, deaths, stringency index, reproduction rate, hospital beds)
- Vaccination coverage vs. composite risk score scatter plot
- Exportable datasets (Risk Scores CSV, Global Trend CSV)

### 🎨 UI/UX — "Obsidian Intelligence" Design System
- Dark luxury aesthetic with clinical precision
- Custom KPI cards, section headers, risk badges, and animated status indicators
- Responsive layout with IBM Plex Mono + Plus Jakarta Sans typography
- Fully themed Plotly charts with a consistent dark color palette

---

## 🔬 Technical Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                        DATA INGESTION                           │
│   JHU COVID-19 CSV  ──►  Pandas DataFrame  ◄──  OWID Dataset   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    Feature Engineering
              (growth rate, 7d avg, lag features)
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
    ┌─────▼─────┐     ┌──────▼──────┐    ┌──────▼──────┐
    │   LSTM    │     │  XGBoost    │    │    SEIR     │
    │ Forecaster│     │  Hotspot    │    │  + Risk     │
    │(TensorFlow│     │  Detector   │    │   Score     │
    │  /Keras)  │     │             │    │  (SciPy)    │
    └─────┬─────┘     └──────┬──────┘    └──────┬──────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                   ┌─────────▼─────────┐
                   │  Streamlit UI     │
                   │  Plotly Charts    │
                   │  KPI Dashboard    │
                   │  Export Tools     │
                   └───────────────────┘
```

**Data Flow:**
1. Raw case/death/vaccination data is fetched from JHU and OWID sources via HTTP
2. Data is cleaned, merged, and feature-engineered into model-ready formats
3. LSTM processes time-series sequences to generate multi-step forecasts
4. XGBoost classifies regions into hotspot risk tiers based on engineered features
5. SEIR ODEs are fit to recent case trajectories to estimate β, σ, γ and R₀
6. A composite risk score is computed and layered onto an interactive global map
7. All outputs are rendered live in the Streamlit dashboard with export capabilities

---

## 📂 Project Structure

```
epiwatch/
│
├── app.py               # Main Streamlit application
├── requirements.txt     # Python dependencies
├── pkl files
└── README.md            # Project documentation
```

---

## 🏆 Competition

**Event:** CodeCure — Flagship Event at SPIRIT 2026  
**Host:** IIT (BHU) Varanasi Annual Techno-Pharma Conference  
**Track:** C — Epidemic Intelligence  
**Round:** 1 (Online Prototype Submission)

---

## 📄 License

This project is submitted for academic and competition purposes under SPIRIT 2026 / CodeCure guidelines.
