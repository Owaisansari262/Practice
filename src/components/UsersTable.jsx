import React from 'react'

const users = [
  { name: 'Mia Torres', email: 'mia@acmecorp.io', role: 'Admin', status: 'Active', spent: 'Rs. 12,480', joined: 'Jan 12, 2026', avatar: 'MT', themeColor: '#6366f1' },
  { name: 'James Okafor', email: 'james@novapulse.com', role: 'Editor', status: 'Active', spent: 'Rs. 7,230', joined: 'Feb 3, 2026', avatar: 'JO', themeColor: '#06b6d4' },
  { name: 'Sara Liu', email: 'sara@driftlabs.dev', role: 'Viewer', status: 'Inactive', spent: 'Rs. 890', joined: 'Mar 20, 2026', avatar: 'SL', themeColor: '#10b981' },
  { name: 'Rahul Mehta', email: 'rahul@stackworks.io', role: 'Editor', status: 'Active', spent: 'Rs. 5,670', joined: 'Apr 1, 2026', avatar: 'RM', themeColor: '#f59e0b' },
  { name: 'Lena Fischer', email: 'lena@orbitmedia.de', role: 'Admin', status: 'Active', spent: 'Rs. 18,340', joined: 'Jan 30, 2026', avatar: 'LF', themeColor: '#ef4444' },
  { name: 'Kwame Asante', email: 'kwame@heliodyne.ai', role: 'Viewer', status: 'Pending', spent: 'Rs. 220', joined: 'Jun 14, 2026', avatar: 'KA', themeColor: '#8b5cf6' },
]

export default function UsersTable() {
  return (
    <>
      {/* Custom Stylesheet taake aapka main code clean aur asaan rahe */}
      <style>{`
        .dark-panel-container {
          background-color: #0f1623;
          border: 1px solid #1e2a3d;
        }
        .custom-table-header {
          border-top: 1px solid #1e2a3d;
          border-bottom: 1px solid #1e2a3d;
          background-color: #0b1120;
        }
        /* Row hover animation aur styling */
        .animated-row {
          border-bottom: 1px solid #1e2a3d;
          background: transparent;
          transition: background-color 0.2s ease-in-out;
        }
        .animated-row:hover {
          background-color: rgba(30, 42, 61, 0.4) !important;
          cursor: pointer;
        }
        .user-title {
          color: #e2e8f0;
          font-size: 14px;
        }
        .user-subtitle {
          color: #64748b;
        }
      `}</style>

      <div className="rounded-3 overflow-hidden dark-panel-container">
        
        {/* Table Header Section */}
        <div className="d-flex align-items-center justify-content-between px-4 py-4">
          <div>
            <h2 className="h6 mb-1 fw-semibold text-light">Recent Users</h2>
            <p className="small mb-0 user-subtitle">6 users this month</p>
          </div>
          <button className="btn btn-sm btn-outline-secondary text-indigo px-3 py-2 fw-medium border-0" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
            Export CSV
          </button>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="table-responsive">
          <table className="table table-borderless table-dark text-nowrap mb-0">
            <thead>
              <tr className="custom-table-header">
                <th className="text-start small fw-semibold user-subtitle p-3">User ↕</th>
                <th className="text-start small fw-semibold user-subtitle p-3">Role ↕</th>
                <th className="text-start small fw-semibold user-subtitle p-3">Status</th>
                <th className="text-start small fw-semibold user-subtitle p-3">Spent ↕</th>
                <th className="text-start small fw-semibold user-subtitle p-3">Joined</th>
                <th className="text-start small fw-semibold user-subtitle p-3"></th>
              </tr>
            </thead>
            
            <tbody>
              {users.map((user, index) => (
                <tr key={index} className="animated-row align-middle">
                  
                  {/* Column 1: Avatar, Name, Email */}
                  <td className="p-3">
                    <div className="d-flex align-items-center gap-3">
                      <div 
                        className="d-flex align-items-center justify-content-center fw-bold rounded-circle flex-shrink-0"
                        style={{ width: 32, height: 32, fontSize: 11, backgroundColor: `${user.themeColor}20`, color: user.themeColor }}
                      >
                        {user.avatar}
                      </div>
                      <div>
                        <p className="mb-0 fw-medium user-title">{user.name}</p>
                        <p className="mb-0 small user-subtitle">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  
                  {/* Column 2: Role */}
                  <td className="p-3 text-secondary small">{user.role}</td>
                  
                  {/* Column 3: Status Badges (Pure Bootstrap Classes with conditional colors) */}
                  <td className="p-3">
                    <span 
                      className={`badge rounded-pill fw-medium px-2 py-1`}
                      style={{ 
                        color: user.status === 'Active' ? '#10b981' : user.status === 'Pending' ? '#f59e0b' : '#64748b',
                        backgroundColor: user.status === 'Active' ? 'rgba(16,185,129,0.12)' : user.status === 'Pending' ? 'rgba(245,158,11,0.12)' : 'rgba(100,116,139,0.1)'
                      }}
                    >
                      {user.status}
                    </span>
                  </td>
                  
                  {/* Column 4: Spent Money */}
                  <td className="p-3 user-title font-monospace small">{user.spent}</td>
                  
                  {/* Column 5: Date Joined */}
                  <td className="p-3 user-subtitle small">{user.joined}</td>
                  
                  {/* Column 6: Action Button */}
                  <td className="p-3">
                    <button className="btn btn-sm text-secondary border-0 p-0 fw-bold" style={{ width: 28, height: 28 }}>
                      •••
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </>
  )
}