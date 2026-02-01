# World Risk & Insight Dashboard

 React project that provides analytical insights into global country data. This application goes beyond simple data fetching to generate custom risk assessments, population pressure indices, and economic exposure scores using frontend logic.

## 🚀 Features

- **Dynamic Risk Assessment**: Calculates country risk levels (Low/Medium/High) based on population thresholds.
- **Analytical Insights**:
  - **Population Pressure Index**: Measures resource strain relative to global baselines.
  - **Economic Exposure Score**: Evaluates sensitivity to global market volatility based on region and size.
  - **Cultural Diversity Score**: Indexes linguistic multiplicity.
- **Interactive Dashboard**:
  - Search by country name.
  - Filter by region.
  - Advanced sorting (Population, Risk Level, Name).
- **Detailed Country Analysis**: Deep dive into specific country metrics and auto-generated summaries.

## 🛠️ Tech Stack

- **Framework**: React (Vite)
- **Language**: JavaScript (ES6+)
- **Routing**: react-router-dom
- **Styling**: Plain CSS (Custom Dashboard UI)
- **API**: REST Countries API (`https://restcountries.com/v3.1/all`)

## ⚙️ Setup & Installation

1. **Clone the repository** (or download source):
   ```bash
   git clone <repository-url>
   cd world-risk-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:5173`

## 🧠 Insight Logic Explanation

The project uses a dedicated utility (`src/utils/insightCalculator.js`) to derive metrics:

1.  **Risk Level**:
    *   **High**: Population > 100M
    *   **Medium**: Population 20M - 100M
    *   **Low**: Population < 20M

2.  **Population Pressure Index (0-100)**:
    *   Normalized score where ~200M population represents maximum standard pressure (100).
    *   Formula: `min(round((population / 200,000,000) * 100), 100)`

3.  **Economic Exposure Score**:
    *   Combines **Regional Weight** (e.g., Europe/Asia have higher trade integration) and **Market Size** (logarithmic population scale).
    *   Formula: `(RegionWeight * 0.6) + (PopulationLogScore * 0.4)`

4.  **Cultural Diversity Score**:
    *   Based on the count of official languages.
    *   Formula: `min(LanguageCount * 20, 100)`

## 📂 Project Structure

```
src/
 ├── components/       # Reusable UI components (Cards, Filters)
 ├── pages/            # Main views (Dashboard, CountryDetails)
 ├── utils/            # Calculation logic (insightCalculator.js)
 ├── App.jsx           # Routing configuration
 ├── main.jsx          # Entry point
 └── styles.css        # Global dashboard styles
```
