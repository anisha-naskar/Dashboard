
import { Card, CardContent } from "@mui/material";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import { STATUS_COLORS } from "./RecentOrders";

function Charts({ salesData, statusData, setStatus, setPage }) {
  const money = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  return (
    <div className="charts-grid">

      {/* REVENUE AND SALES LINE CHART */}
      <Card className="panel chart-panel">
        <CardContent>
          <div className="panel-heading">
            <div>
              <h3>Revenue & Sales Trend</h3>
              <p>Monthly performance overview</p>
            </div>
            <span className="chart-label">Yearly</span>
          </div>

          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid
                  strokeDasharray="4 4"
                  vertical={false}
                  stroke="#EAE7DF"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  yAxisId="left"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value, name) => [
                    name === "Revenue" ? money(value) : value,
                    name
                  ]}
                />

                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#A85E3E"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 7 }}
                />

                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="sales"
                  name="Sales"
                  stroke="#748B61"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot revenue-dot" />
              Revenue
            </span>
            <span>
              <i className="legend-dot sales-dot" />
              Sales
            </span>
          </div>
        </CardContent>
      </Card>

      {/* ORDER STATUS PIE CHART */}
      <Card className="panel chart-panel">
        <CardContent>
          <div className="panel-heading">
            <div>
              <h3>Order Status</h3>
              <p>Distribution of orders</p>
            </div>
          </div>

          <div className="pie-area">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData.filter(item => item.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                  cursor="pointer"
                  onClick={entry => {
                    setStatus(entry.name);
                    setPage("Orders");
                  }}
                >
                  {statusData
                    .filter(item => item.value > 0)
                    .map(item => (
                      <Cell
                        key={item.name}
                        fill={STATUS_COLORS[item.name]}
                      />
                    ))}
                </Pie>

                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}

export default Charts;
