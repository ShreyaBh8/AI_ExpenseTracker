import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";



// Memoized chart components for better performance
export const TransacPieChart = React.memo(({ totalIncome, totalBalance, totalExpense }) => {
  const data = useMemo(() => [
    { name: 'Income', value: totalIncome },
    { name: 'income', value: totalExpense },
    { name: 'Balance', value: totalBalance },
  ], [totalIncome, totalBalance, totalExpense]);

  const COLORS = ['#FF6B6B', '#FFA955', '#6DE1D2'];

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
});

export const TransExpenseChart = React.memo(({ expense }) => {
  const data = useMemo(() => expense.map((exp) => ({
    name: exp.category,
    amount: exp.amount
  })), [expense]);

const COLORS = ['#A259FF', '#C084FC'];
  return (
    <div style={{ width: '100%', height: 230 }}>
      <ResponsiveContainer>
        <BarChart data={data} barCategoryGap="40%">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: '13px' }} />
          <YAxis tick={{ fontSize: '13px' }}/>
          
          <Bar dataKey="amount" barSize={30} radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

export const TransRingChart = React.memo(({ income }) => {
  console.log(income);
  const data = useMemo(() => income.map((inc) => ({
    name: inc.category,
    amount: inc.amount
  })), [income]);

 const COLORS = ['#007F7F','#40E0D0'];

  return (
    <div style={{ width: '100%', height: 230 }}>
      <ResponsiveContainer>
        <BarChart data={data} barCategoryGap="40%">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: '13px' }}/>
          <YAxis tick={{ fontSize: '13px' }}/>
      
          <Bar dataKey="amount" barSize={30} radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});
