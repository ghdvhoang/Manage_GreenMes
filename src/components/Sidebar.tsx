import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import type { Module, Testcase } from '../data/types';

interface SidebarProps {
  modules: Module[];
  testcases: Testcase[];
  activeModuleId: string | null; // null represents Dashboard
  setActiveModuleId: (id: string | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  testcases,
  activeModuleId,
  setActiveModuleId
}) => {
  // Helper to calculate progress metrics for a module
  const getModuleMetrics = (moduleId: string) => {
    const moduleTcs = testcases.filter(tc => tc.moduleId === moduleId);
    const total = moduleTcs.length;
    if (total === 0) return { percent: 0 };
    
    const passed = moduleTcs.filter(tc => tc.status === 'PASS').length;
    const percent = Math.round((passed / total) * 100);
    return { percent };
  };

  return (
    <aside className="sidebar" style={{
      width: '280px',
      backgroundColor: 'var(--sidebar-bg)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 90,
      flexShrink: 0
    }}>
      {/* Spacer for sticky header */}
      <div style={{ height: '64px', borderBottom: '1px solid var(--border)' }} />

      {/* Navigation List */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }} className="custom-scrollbar">
        {/* Dashboard Link */}
        <button
          onClick={() => setActiveModuleId(null)}
          style={{
            width: '100%',
            justifyContent: 'flex-start',
            padding: '10px 14px',
            backgroundColor: activeModuleId === null ? 'var(--card-bg)' : 'transparent',
            borderColor: activeModuleId === null ? 'var(--border)' : 'transparent',
            color: activeModuleId === null ? 'var(--accent)' : 'var(--text)',
            boxShadow: activeModuleId === null ? 'var(--shadow)' : 'none',
            borderRadius: '10px',
            fontWeight: activeModuleId === null ? 600 : 500,
          }}
        >
          <LayoutDashboard size={18} style={{ color: activeModuleId === null ? 'var(--accent)' : 'var(--text-secondary)' }} />
          <span>Dashboard</span>
        </button>

        {/* Separator */}
        <div style={{
          height: '1px',
          backgroundColor: 'var(--border)',
          margin: '12px 6px 8px 6px'
        }} />

        <div style={{
          fontSize: '11px',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          paddingLeft: '14px',
          marginBottom: '8px',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          Chức năng (F01 - F15)
        </div>

        {/* Module Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {modules.map((mod) => {
            const isActive = activeModuleId === mod.id;
            const { percent } = getModuleMetrics(mod.id);

            return (
              <button
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  padding: '10px 12px',
                  backgroundColor: isActive ? 'var(--card-bg)' : 'transparent',
                  borderColor: isActive ? 'var(--border)' : 'transparent',
                  color: 'var(--text)',
                  boxShadow: isActive ? 'var(--shadow)' : 'none',
                  borderRadius: '10px',
                  textAlign: 'left',
                  gap: '4px',
                  transition: 'background-color 0.15s ease'
                }}
                className="sidebar-module-btn"
              >
                {/* Module Code and Name */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      backgroundColor: isActive ? 'var(--accent-bg)' : 'var(--hover-bg)',
                      color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      flexShrink: 0
                    }}>
                      {mod.code}
                    </span>
                    <span style={{
                      fontSize: '13px',
                      fontWeight: isActive ? 600 : 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      color: isActive ? 'var(--text)' : 'var(--text-secondary)'
                    }}>
                      {mod.title}
                    </span>
                  </div>
                  
                  <span style={{ 
                    fontSize: '11px', 
                    fontWeight: 600, 
                    color: percent === 100 ? 'var(--color-pass)' : 'var(--text-secondary)',
                    flexShrink: 0
                  }}>
                    {percent}%
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{ 
                  width: '100%', 
                  height: '4px', 
                  backgroundColor: 'var(--border)', 
                  borderRadius: '2px',
                  overflow: 'hidden',
                  marginTop: '2px'
                }}>
                  <div style={{ 
                    width: `${percent}%`, 
                    height: '100%', 
                    backgroundColor: percent === 100 ? 'var(--color-pass)' : 'var(--accent)',
                    borderRadius: '2px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Sidebar Footer info */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border)',
        fontSize: '11px',
        color: 'var(--text-secondary)',
        fontWeight: 500
      }}>
        Green IMES Manual Checklist
      </div>
      
      <style>{`
        .sidebar-module-btn:hover {
          background-color: var(--hover-bg) !important;
        }
        @media (max-width: 768px) {
          aside.sidebar {
            width: 100% !important;
            height: auto !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border) !important;
            position: fixed !important;
            top: 64px !important;
            left: 0 !important;
            right: 0 !important;
            bottom: auto !important;
            max-height: 250px;
          }
          .sidebar-module-btn {
            padding: 8px 10px !important;
          }
        }
      `}</style>
    </aside>
  );
};
