import React from 'react'

const navItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'analytics', label: 'Analytics', icon: '📈' },
  { id: 'users', label: 'Users', icon: '👥' },
  { id: 'orders', label: 'Orders', icon: '🛒' },
  { id: 'notifications', label: 'Notifications', icon: '🔔', badge: 4 },
]

const bottomItems = [
  { id: 'settings', label: 'Settings', icon: '⚙️' },
  { id: 'help', label: 'Help', icon: '❓' },
]

export default function Sidebar({ active, onNavChange, collapsed, onToggle }) {
  return (
    <>
      {!collapsed && (
        <div 
          className="d-md-none position-fixed top-0 start-0 w-100 vh-100 bg-black bg-opacity-50"
          style={{ zIndex: 1040 }}
          onClick={onToggle}
        />
      )}

      <aside
        className={`d-flex flex-column vh-100 flex-shrink-0`}
        style={{
          width: window.innerWidth < 768 ? '240px' : (collapsed ? '70px' : '240px'),
          backgroundColor: '#0b1120',
          borderRight: '1px solid #1e2a3d',
          position: window.innerWidth < 768 ? 'fixed' : 'relative',
          top: 0,
          left: window.innerWidth < 768 && collapsed ? '-100%' : '0',
          zIndex: 1050,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div 
          className="d-flex align-items-center justify-content-between px-3" 
          style={{ height: '64px', borderBottom: '1px solid #1e2a3d' }}
        >
          <div className="d-flex align-items-center gap-2 overflow-hidden">
            <div 
              className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0" 
              style={{ 
                width: '32px', 
                height: '32px', 
                background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                fontSize: '14px'
              }}
            >
              ⚡
            </div>
            
            {(window.innerWidth < 768 || !collapsed) && (
              <span className="fw-semibold text-white text-nowrap" style={{ fontSize: '14px', letterSpacing: '0.5px' }}>
                Sales Dashboard
              </span>
            )}
          </div>

          <button
            onClick={onToggle}
            className="btn p-0 d-flex align-items-center justify-content-center rounded-2 border-0 text-secondary"
            style={{ backgroundColor: 'transparent', width: '28px', height: '28px', fontSize: '16px' }}
          >
            <span style={{ 
              display: 'inline-block',
              transform: (window.innerWidth >= 768 && collapsed) ? 'rotate(180deg)' : 'none', 
              transition: 'transform 0.3s',
              lineHeight: '1'
            }}>
              ‹
            </span>
          </button>
        </div>

        <nav className="d-flex flex-column gap-1 px-2 py-3 flex-grow-1 overflow-y-auto">
          {(window.innerWidth < 768 || !collapsed) && (
            <p className="text-uppercase fw-bold px-3 mb-2" style={{ color: '#3b4e6f', fontSize: '10px', letterSpacing: '1px' }}>
              Menu
            </p>
          )}
          
          {navItems.map(({ id, label, icon: IconSymbol, badge }) => {
            const isActive = active === id
            const showText = window.innerWidth < 768 || !collapsed;
            
            return (
              <button
                key={id}
                onClick={() => {
                  onNavChange(id);
                  if(window.innerWidth < 768) onToggle();
                }}
                className="btn d-flex align-items-center gap-3 rounded-3 px-3 w-100 border-0 text-start position-relative"
                style={{
                  height: '40px',
                  backgroundColor: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                  color: isActive ? '#818cf8' : '#64748b',
                  transition: 'all 0.2s ease',
                }}
                title={!showText ? label : undefined}
              >
                {isActive && (
                  <div 
                    className="position-absolute start-0 top-50 translate-middle-y rounded-end" 
                    style={{ width: '3px', height: '20px', backgroundColor: '#6366f1' }}
                  />
                )}
                
                <span className="flex-shrink-0" style={{ fontSize: '16px', width: '18px', textAlign: 'center' }}>{IconSymbol}</span>
                {showText && <span className="text-truncate" style={{ fontSize: '14px', fontWeight: '500' }}>{label}</span>}
                
                {showText && badge && (
                  <span 
                    className="badge rounded-pill ms-auto" 
                    style={{ backgroundColor: 'rgba(99,102,241,0.2)', color: '#818cf8', fontSize: '11px' }}
                  >
                    {badge}
                  </span>
                )}
              </button>
            )
          })}

          <div className="my-2" style={{ borderTop: '1px solid #1e2a3d' }} />

          {(window.innerWidth < 768 || !collapsed) && (
            <p className="text-uppercase fw-bold px-3 mb-2" style={{ color: '#3b4e6f', fontSize: '10px', letterSpacing: '1px' }}>
              System
            </p>
          )}
          
          {bottomItems.map(({ id, label, icon: IconSymbol }) => {
            const isActive = active === id
            const showText = window.innerWidth < 768 || !collapsed;

            return (
              <button
                key={id}
                onClick={() => {
                  onNavChange(id);
                  if(window.innerWidth < 768) onToggle();
                }}
                className="btn d-flex align-items-center gap-3 rounded-3 px-3 w-100 border-0 text-start"
                style={{
                  height: '40px',
                  backgroundColor: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                  color: isActive ? '#818cf8' : '#64748b',
                }}
                title={!showText ? label : undefined}
              >
                <span className="flex-shrink-0" style={{ fontSize: '16px', width: '18px', textAlign: 'center' }}>{IconSymbol}</span>
                {showText && <span className="text-truncate" style={{ fontSize: '14px', fontWeight: '500' }}>{label}</span>}
              </button>
            )
          })}
        </nav>

        <div className="p-2" style={{ borderTop: '1px solid #1e2a3d' }}>
          <div className="d-flex align-items-center gap-2 p-2 rounded-3 text-decoration-none" style={{ cursor: 'pointer' }}>
            <div 
              className="d-flex align-items-center justify-content-center rounded-circle fw-bold text-white flex-shrink-0" 
              style={{ 
                width: '32px', 
                height: '32px', 
                fontSize: '12px',
                background: 'linear-gradient(135deg, #6366f1, #06b6d4)' 
              }}
            >
              OA 
            </div>
            
            {(window.innerWidth < 768 || !collapsed) && (
              <div className="flex-grow-1 min-w-0 text-start ms-1">
                <p className="mb-0 text-truncate fw-semibold" style={{ color: '#e2e8f0', fontSize: '13px' }}>Owais</p>
                <p className="mb-0 text-truncate text-muted" style={{ fontSize: '11px' }}>Admin</p>
              </div>
            )}
            
            {(window.innerWidth < 768 || !collapsed) && (
              <span className="text-secondary ms-auto" style={{ fontSize: '14px' }}>🚪</span>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}