import React from 'react'
// Recharts ke sirf zaroori components import kiye hain
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Direct', value: 38, color: '#6366f1' },
  { name: 'Organic', value: 27, color: '#06b6d4' },
  { name: 'Referral', value: 21, color: '#10b981' },
  { name: 'Social', value: 14, color: '#f59e0b' },
]

// 1. Tooltip Component: Jab user chart par mouse le jaye (Bohut simple kar diya hai)
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const currentData = payload[0].payload;
    return (
      // Bootstrap classes se tooltip ko dark aur pyara banaya hai
      <div className="card bg-dark border-secondary border-opacity-50 p-2 text-white small shadow">
        <span style={{ color: currentData.color }}>{payload[0].name}: </span>
        <span className="font-monospace fw-bold">{payload[0].value}%</span>
      </div>
    )
  }
  return null
}

export default function DonutChart() {
  return (
    // Main Container: Pure Bootstrap Card
    <div className="card bg-dark border-secondary border-opacity-25 rounded-3 p-4">
      
      {/* Title Header */}
      <div className="mb-3">
        <h2 className="h6 mb-1 fw-bold text-light">Traffic Sources</h2>
        <p className="small mb-0 text-muted">Last 30 days</p>
      </div>

      {/* 2. Recharts Area: Iska structural code bilkul clean kar diya hai */}
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}  // Donut ki andar wali golai
            outerRadius={75}  // Donut ki bahar wali golai
            dataKey="value"
            strokeWidth={0}   // Slices ke darmiyan border hatane ke liye
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          {/* Custom Tooltip yahan render ho raha hai */}
          <Tooltip content={<CustomTooltip />}
          animationDuration={2000}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* 3. Legends Area (Niche diye gaye labels jo Bootstrap grid se automatic set hain) */}
      <div className="row g-2 mt-2">
        {data.map((item, index) => (
          <div key={index} className="col-6">
            <div className="d-flex align-items-center gap-2">
              {/* Rang-biranga chota circle */}
              <span 
                className="rounded-circle flex-shrink-0" 
                style={{ width: 8, height: 8, backgroundColor: item.color }} 
              />
              {/* Label Name */}
              <span className="small text-muted">{item.name}</span>
              {/* Percentage Value */}
              <span className="ms-auto small fw-bold text-light font-monospace">{item.value}%</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}