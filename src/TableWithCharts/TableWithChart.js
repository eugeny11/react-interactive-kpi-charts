import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import "./TableWithChart.css";

const data = [
  {
    id: "revenue",
    indicator: "Revenue",
    currentDay: 5005.21,
    yesterday: 4805.21,
    weekly: 4700,
    money: true,
  },
  {
    id: "cash",
    indicator: "Cash payments",
    currentDay: 3000,
    yesterday: 2800,
    weekly: 2700,
    money: true,
  },
  {
    id: "transfers",
    indicator: "Bank transfers",
    currentDay: 1000,
    yesterday: 1000,
    weekly: 1100,
    money: true,
  },
  {
    id: "cards",
    indicator: "Card payments",
    currentDay: 1005.21,
    yesterday: 1005.21,
    weekly: 900,
    money: true,
  },
  {
    id: "average-transaction",
    indicator: "Average transaction",
    currentDay: 5005.21 / 34,
    yesterday: 4805.21 / 36,
    weekly: 4700 / 32,
    money: true,
  },
  {
    id: "average-guest",
    indicator: "Average spend per guest",
    currentDay: 5005.21 / 42,
    yesterday: 4805.21 / 40,
    weekly: 4700 / 39,
    money: true,
  },
  {
    id: "refunds",
    indicator: "Voids after payment",
    currentDay: 10,
    yesterday: 11,
    weekly: 9,
    money: true,
  },
  {
    id: "cancellations",
    indicator: "Voids before payment",
    currentDay: 13,
    yesterday: 13,
    weekly: 9,
    money: true,
  },
  {
    id: "transactions",
    indicator: "Number of transactions",
    currentDay: 34,
    yesterday: 36,
    weekly: 32,
  },
  {
    id: "guests",
    indicator: "Number of guests",
    currentDay: 42,
    yesterday: 40,
    weekly: 39,
  },
];

const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

const numberFormatter = new Intl.NumberFormat("en-IE");

function formatValue(value, money) {
  return money
    ? currencyFormatter.format(value)
    : numberFormatter.format(value);
}

function calculateChange(current, previous) {
  if (previous === 0) {
    return current === 0 ? 0 : null;
  }

  return ((current - previous) / previous) * 100;
}

function getChangeClass(change) {
  if (change === null || change === 0) {
    return "cell-gray";
  }

  return change > 0 ? "cell-green" : "cell-red";
}

function formatChange(change) {
  if (change === null) return "N/A";

  return `${change > 0 ? "+" : ""}${change.toFixed(1)}%`;
}

const chartOptions = {
  responsive: true,
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

const TableWithChart = () => {
  const [activeId, setActiveId] = useState(null);

  const handleClick = (id) => {
    setActiveId(previous =>
      previous === id ? null : id
    );
  };

  return (
    <div className="flex-table">

      <div className="flex-row flex-header">
        <div className="flex-cell indicator-cell">
          Performance indicator
        </div>

        <div className="flex-cell">
          Today
        </div>

        <div className="flex-cell yesterday">
          Yesterday
        </div>

        <div className="flex-cell percentage-cell">
          Change
        </div>

        <div className="flex-cell">
          Same weekday last week
        </div>
      </div>

      {data.map((row) => {
        const change = calculateChange(
          row.currentDay,
          row.yesterday
        );

        const weeklyChange = calculateChange(
          row.currentDay,
          row.weekly
        );

        const isActive = activeId === row.id;

        return (
          <React.Fragment key={row.id}>

            <div
              className={`flex-row ${isActive ? "active" : ""}`}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-controls={`chart-${row.id}`}
              onClick={() => handleClick(row.id)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  event.preventDefault();
                  handleClick(row.id);
                }
              }}
            >

              <div className="flex-cell indicator-cell cell-gray">
                {row.indicator}
              </div>

              <div className="flex-cell">
                {formatValue(row.currentDay, row.money)}
              </div>

              <div className="flex-cell yesterday">
                {formatValue(row.yesterday, row.money)}
              </div>

              <div
                className={`flex-cell percentage-cell ${getChangeClass(change)}`}
              >
                {formatChange(change)}
              </div>

              <div
                className={`flex-cell ${getChangeClass(weeklyChange)}`}
              >
                {formatValue(row.weekly, row.money)}
              </div>

            </div>

            <div
              className="chart-container"
              id={`chart-${row.id}`}
              aria-hidden={!isActive}
            >
              {isActive && (
                <Line
                  data={{
                    labels: [
                      "Same weekday last week",
                      "Yesterday",
                      "Today",
                    ],
                    datasets: [
                      {
                        label: row.indicator,
                        data: [
                          row.weekly,
                          row.yesterday,
                          row.currentDay,
                        ],
                        backgroundColor: "rgba(75, 192, 192, 0.2)",
                        borderColor: "rgb(75, 192, 192)",
                        fill: true,
                        tension: 0.3,
                      },
                    ],
                  }}
                  options={chartOptions}
                />
              )}
            </div>

          </React.Fragment>
        );
      })}

    </div>
  );
};

export default TableWithChart;