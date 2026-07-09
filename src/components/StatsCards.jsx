import React from 'react'

const stats = [
  {
    label: 'Total Revenue',
    value: 'Rs. 84,254',
    change: '+12.5%',
    up: true,
    icon: '💰',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'Active Users',
    value: '24,890',
    change: '+8.2%',
    up: true,
    icon: '👥',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'New Orders',
    value: '3,471',
    change: '-3.1%',
    up: false,
    icon: '🛍️',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    sub: 'vs last month',
  },
  {
    label: 'Uptime',
    value: '99.98%',
    change: '+0.02%',
    up: true,
    icon: '⚡',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
    sub: 'last 30 days',
  },
]

export default function StatsCards() {
  return (
    <>
      <style>{`
        .custom-stat-card {
          background: #0f1623;
          border: 1px solid #1e2a3d;
          transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .custom-stat-card:hover {
          transform: translateY(-4px);
          border-color: #334155;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
        }
      `}</style>

      <div className="row g-4">
        {stats.map(({ label, value, change, up, icon, color, bg, sub }) => (
          <div key={label} className="col-10 col-sm-6 col-lg-3 mx-auto mx-sm-0">
            <div className="custom-stat-card p-4 rounded-3 h-100 d-flex flex-column justify-content-between gap-4">
              <div className="d-flex align-items-start justify-content-between">
                <div 
                  className="d-flex align-items-center justify-content-center rounded-2" 
                  style={{ width: 38, height: 38, background: bg, fontSize: '16px' }}
                >
                  {icon}
                </div>
                <span 
                  className="d-flex align-items-center gap-1 small fw-semibold px-2 py-1 rounded-pill" 
                  style={{ 
                    color: up ? '#10b981' : '#ef4444',
                    background: up ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                    fontSize: '11px'
                  }}
                >
                  <span style={{ fontSize: '10px', lineHeight: '1' }}>{up ? '▲' : '▼'}</span>
                  {change}
                </span>
              </div>
              
              <div>
                <p 
                  className="h4 mb-1 text-white fw-bold" 
                  style={{ fontFamily: 'monospace, monospace', letterSpacing: '-0.02em' }}
                >
                  {value}
                </p>
                <p className="text-secondary mb-1 fw-medium" style={{ fontSize: '14px' }}>
                  {label}
                </p>
                <p className="text-muted mb-0" style={{ fontSize: '12px', opacity: 0.6 }}>
                  {sub}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}