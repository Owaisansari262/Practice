import React from 'react'

const events = [
  { icon: '👤', color: '#6366f1', bg: 'rgba(99,102,241,0.12)', text: 'New user registered', user: 'Mia Torres', time: '2m ago' },
  { icon: '💳', color: '#10b981', bg: 'rgba(16,185,129,0.12)', text: 'Payment received', user: 'Rs. 1,240 via Stripe', time: '14m ago' },
  { icon: '⚠️', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', text: 'High CPU usage', user: 'us-east-2 server', time: '32m ago' },
  { icon: '📦', color: '#06b6d4', bg: 'rgba(6,182,212,0.12)', text: 'Order shipped', user: '#ORD-4821', time: '1h ago' },
  { icon: '✅', color: '#10b981', bg: 'rgba(16,185,129,0.12)', text: 'Deployment success', user: 'v2.4.1 → production', time: '2h ago' },
  { icon: '🔄', color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', text: 'Database backup', user: 'Completed 98 MB', time: '3h ago' },
]

export default function ActivityFeed() {
  return (
    // 'bg-dark' se main container dark banta hai aur 'card' component se proper structure milta hai
    <div className="card bg-dark border-secondary border-opacity-25 rounded-3 p-4">
      
      {/* Header Section */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="h6 mb-0 fw-bold text-light">Activity Feed</h2>
        <button className="btn btn-link text-primary btn-sm text-decoration-none p-0 fw-medium">
          View all
        </button>
      </div>

      {/* Activity List Container */}
      <div className="d-flex flex-column gap-3">
        {events.map((event, index) => (
          <div key={index} className="d-flex align-items-center justify-content-between">
            
            {/* Left Side: Icon + Text Details */}
            <div className="d-flex align-items-center gap-3 min-w-0">
              
              {/* Box for Emoji Icon */}
              <div 
                className="d-flex align-items-center justify-content-center rounded-2 flex-shrink-0" 
                style={{ width: 32, height: 32, backgroundColor: event.bg, fontSize: '14px' }}
              >
                {event.icon}
              </div>
              
              {/* Main Text and Subtext */}
              <div className="text-truncate">
                <p className="mb-0 fw-medium text-light small text-truncate">{event.text}</p>
                <p className="mb-0 text-muted small text-truncate" style={{ fontSize: '12px' }}>{event.user}</p>
              </div>

            </div>

            {/* Right Side: Timestamp */}
            <span className="text-muted small flex-shrink-0 ps-2" style={{ fontSize: '11px' }}>
              {event.time}
            </span>

          </div>
        ))}
      </div>

    </div>
  )
}

