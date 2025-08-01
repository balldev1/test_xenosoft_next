// components/ChartCard.tsx
"use client";

import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#4ade80", "#f87171"];

type Quote = {
  _id: string;
  text: string;
  upvotes: number;
  downvotes: number;
};

type ChartCardProps = {
  quotes: Quote[];
};
const ChartCard = ({ quotes }: ChartCardProps) => {
  if (!quotes || quotes.length === 0) return null;

  const pieData = [
    {
      name: "👍 Total Upvotes",
      value: quotes.reduce((sum, q) => sum + q.upvotes, 0),
    },
    {
      name: "👎 Total Downvotes",
      value: quotes.reduce((sum, q) => sum + q.downvotes, 0),
    },
  ];

  return (
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white rounded  shadow">
      {/* 🟩 Bar Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-2 text-black">Bar Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={quotes}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="text"
              tick={{ fontSize: 12 }}
              interval={0}
              angle={-20}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="upvotes" fill="#4ade80" name="👍 Upvotes" />
            <Bar dataKey="downvotes" fill="#f87171" name="👎 Downvotes" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🟦 Line Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-2 text-black">Line Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={quotes}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="text"
              tick={{ fontSize: 12 }}
              interval={0}
              angle={-20}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="upvotes"
              stroke="#4ade80"
              name="👍 Upvotes"
            />
            <Line
              type="monotone"
              dataKey="downvotes"
              stroke="#f87171"
              name="👎 Downvotes"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🟪 Pie Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-2 text-black">
          Pie Chart (Total Votes)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Tooltip />
            <Legend />
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {COLORS.map((color, index) => (
                <Cell key={index} fill={color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartCard;
