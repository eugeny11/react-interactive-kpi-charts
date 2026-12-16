# React Interactive KPI Charts

An interactive React dashboard for visualizing business performance indicators. It combines a comparison table, calculated percentage changes, conditional color indicators, and expandable Chart.js visualizations.

![React Interactive KPI Charts dashboard](./dashboard.png)

## Overview

The dashboard presents a fictional point-of-sale performance dataset, including revenue, payment methods, average transaction value, average spend per guest, transaction adjustments, and activity counts.

Each row compares three reference periods: today, yesterday, and the same weekday last week. Selecting a row opens its associated line chart.

## Features

- Ten business performance indicators.
- Interactive, expandable line charts for individual metrics.
- Automatic percentage change calculation.
- Conditional color indicators for daily and weekly comparisons.
- Euro currency formatting with `Intl.NumberFormat`.
- Derived average transaction and guest spending values.
- Keyboard-operable row selection.
- Responsive layout with mobile CSS breakpoints.

## Technology Stack

- React 18
- JavaScript (ES6+)
- Chart.js
- react-chartjs-2
- CSS3 and Flexbox
- Create React App / react-scripts

## Application Logic

The dashboard uses a static demonstration dataset containing numeric values rather than preformatted strings.

The percentage change is calculated as:

```text
(current value - previous value) / previous value × 100
```

A zero reference value is handled separately to avoid division by zero. Positive, negative, and unchanged results receive distinct visual treatments.

Average transaction value and average spend per guest are derived from revenue and the corresponding counts.

Currency and count formatting are handled separately from calculations. Green and red indicate the direction of change; an increase is not necessarily a favorable business outcome for every metric.

The chart displays the three reference values in chronological order. It is a comparison of selected periods, not a continuous time-series dataset.

## Component Architecture

The root `App` renders the `TableWithChart` component, which manages the selected row with React's `useState` hook.

Each metric has a stable identifier. Clicking a row or using Enter or Space toggles its chart. Only the selected chart is mounted, and the existing CSS controls the expanded chart area.

The component separates formatting, percentage calculations, and visual classification into focused helper functions.

## Project Structure

```text
public/
└── index.html                    HTML entry template

src/
├── index.js                      React entry point
├── index.css                     Global styles
├── App.js                        Root component
└── TableWithCharts/
    ├── TableWithChart.js         Data, comparison logic and charts
    └── TableWithChart.css        Responsive table and chart styles

package.json                      Project dependencies and scripts
package-lock.json                 Locked dependency versions
dashboard.png                     Dashboard screenshot
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/eugeny11/react-interactive-kpi-charts.git
cd react-interactive-kpi-charts
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open the local URL displayed in the terminal.

Create a production build:

```bash
npm run build
```

The resulting static application is generated in the `build/` directory.

## Project Status

This is a modernized legacy React portfolio demonstration. The interface has been localized to English, the example monetary values are denominated in EUR, and previously hard-coded percentage changes are now calculated from the numerical dataset.

The application has been checked locally and its production build has completed successfully. Comprehensive automated testing and cross-browser verification have not been performed.

The dashboard uses fictional local data. There is no live analytics API, database, authentication, or financial reporting integration.

## Portfolio Context

Part of the **Nemeton Web Portals** development portfolio, demonstrating React component logic, data presentation, interactive visualization, and business metric calculations.

GitHub: [github.com/eugeny11](https://github.com/eugeny11)
