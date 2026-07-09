import React, { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Data ko Pakistani Rupees ke mutabiq format kiya gaya hai
const monthlyData = [
  { month: 'Jan', revenue: 42000, users: 1800 },
  { month: 'Feb', revenue: 51000, users: 2100 },
  { month: 'Mar', revenue: 47000, users: 1950 },
  { month: 'Apr', revenue: 63000, users: 2600 },
  { month: 'May', revenue: 58000, users: 2400 },
  { month: 'Jun', revenue: 72000, users: 3100 },
  { month: 'Jul', revenue: 84254, users: 3471 },
]

// 1. Tooltip Component: Mouse le jaane par Rs. ke saath data dikhayega
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="card bg-dark border-secondary border-opacity-50 p-2 text-white small shadow">
        <p className="fw-bold mb-1 text-muted">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="mb-0 small" style={{ color: p.color }}>
            {/* Dollar ($) hata kar Rs. laga diya hai */}
            {p.name === 'revenue' ? 'Rs. ' : ''}{p.value.toLocaleString()} {p.name === 'users' ? 'users' : ''}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function RevenueChart() {
  // Tab switcher state (Line view ya Bar view)
  const [activeTab, setActiveTab] = useState('line')

  return (
    <div className="card bg-dark border-secondary border-opacity-25 rounded-3 p-4">
      
      {/* Header aur Toggle Buttons */}
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
        <div>
          <h2 className="h6 mb-1 fw-bold text-light">Revenue & Growth</h2>
          <p className="small mb-0 text-muted">Jan – Jul 2026</p>
        </div>
        
        {/* Bootstrap Buttons */}
        <div className="btn-group border border-secondary border-opacity-50 rounded overflow-hidden">
          <button 
            onClick={() => setActiveTab('line')}
            className={`btn btn-sm px-3 py-1 fw-medium ${activeTab === 'line' ? 'btn-primary' : 'btn-dark text-muted border-0'}`}
          >
            Line
          </button>
          <button 
            onClick={() => setActiveTab('bar')}
            className={`btn btn-sm px-3 py-1 fw-medium ${activeTab === 'bar' ? 'btn-primary' : 'btn-dark text-muted border-0'}`}
          >
            Bar
          </button>
        </div>
      </div>

      {/* 2. Charts Container Area */}
      <ResponsiveContainer width="100%" height={220}>
        {activeTab === 'line' ? (
          // LINE CHART VIEW
          <LineChart data={monthlyData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3d" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            
            {/* tickFormatter mein '$' ki jagah 'Rs.' kar diya gaya hai */}
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `Rs. ${(v / 1000).toFixed(0)}k`} />
            
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={false} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey="users" stroke="#06b6d4" strokeWidth={3} dot={false} activeDot={{ r: 5 }} />
          </LineChart>
        ) : (
          // BAR CHART VIEW
          <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3d" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            
            {/* tickFormatter mein '$' ki jagah 'Rs.' kar diya gaya hai */}
            <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `Rs. ${(v / 1000).toFixed(0)}k`} />
            
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" fill="#6366f1" opacity={0.8} radius={[3, 3, 0, 0]} />
            <Bar dataKey="users" fill="#06b6d4" opacity={0.7} radius={[3, 3, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>

      {/* 3. Bottom Legends Area */}
      <div className="d-flex gap-4 mt-3">
        <div className="d-flex align-items-center gap-2 small text-muted">
          <span className="rounded-circle" style={{ width: 10, height: 10, backgroundColor: '#6366f1' }} />
          Revenue (PKR)
        </div>
        <div className="d-flex align-items-center gap-2 small text-muted">
          <span className="rounded-circle" style={{ width: 10, height: 10, backgroundColor: '#06b6d4' }} />
          Users
        </div>
      </div>

    </div>
  )
}