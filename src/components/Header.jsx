import React from 'react'

export default function Header() {
  const today = new Date().toLocaleDateString('en-PK', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <header
      className="d-flex align-items-center gap-3 px-3 px-md-4 py-3"
      style={{ background: '#080c14', borderBottom: '1px solid #1e2a3d', minHeight: 64 }}
    >
      {/* Search Bar */}
      <div 
        className="d-flex align-items-center gap-2 rounded-3 px-3 flex-grow-1" 
        style={{ background: '#0f1623', border: '1px solid #1e2a3d', height: '36px', maxWidth: '320px' }}
      >
        {/* Pure CSS Search Icon Character */}
        <span style={{ color: '#64748b', fontSize: '14px', transform: 'rotate(-45deg)', display: 'inline-block' }}>⚲</span>
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent border-0 text-white shadow-none w-100"
          style={{ color: '#94a3b8', fontSize: '14px' }}
        />
        <span className="badge text-secondary rounded bg-dark border border-secondary border-opacity-25" style={{ fontSize: '10px' }}>⌘K</span>
      </div>

      {/* Right Side Items */}
      <div className="ms-auto d-flex align-items-center gap-3">
        {/* Date Section */}
        <div className="d-none d-md-flex align-items-center gap-2" style={{ color: '#64748b', fontSize: '13px' }}>
          <span style={{ fontSize: '14px' }}>📅</span>
          <span>{today}</span>
        </div>

        {/* Notifications Button */}
        <button 
          className="btn p-0 border-0 position-relative d-flex align-items-center justify-content-center rounded-3 text-secondary" 
          style={{ width: '36px', height: '36px', backgroundColor: 'transparent' }}
        >
          {/* Pure Character Bell Icon */}
          <span style={{ fontSize: '16px', color: '#64748b' }}>🔔</span>
          <span 
            className="position-absolute rounded-circle" 
            style={{ background: '#6366f1', width: '6px', height: '6px', top: '6px', right: '6px' }} 
          />
        </button>

        {/* User Avatar */}
        <div 
          className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0" 
          style={{ width: '36px', height: '36px', fontSize: '13px', background: 'linear-gradient(135deg, #6366f1, #06b6d4)', cursor: 'pointer' }}
        >
          OA
        </div>
      </div>
    </header>
  )
}