import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Clock, 
  ChevronRight,
  Flame
} from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import type { Module, Testcase } from '../data/types';

// Register Chart.js modules
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

interface DashboardProps {
  modules: Module[];
  testcases: Testcase[];
  setActiveModuleId: (id: string | null) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  modules,
  testcases,
  setActiveModuleId
}) => {
  const totalCases = testcases.length;
  const passedCases = testcases.filter(tc => tc.status === 'PASS').length;
  const failedCases = testcases.filter(tc => tc.status === 'FAIL').length;
  const pendingCases = testcases.filter(tc => tc.status === 'PENDING').length;
  const passRate = totalCases > 0 ? Math.round((passedCases / totalCases) * 100) : 0;

  // Chart 1: Status Distribution
  const doughnutData = {
    labels: ['Passed', 'Failed', 'Pending'],
    datasets: [
      {
        data: [passedCases, failedCases, pendingCases],
        backgroundColor: [
          '#10b981', // Green
          '#ef4444', // Red
          '#f59e0b'  // Yellow/Orange
        ],
        borderColor: 'var(--card-bg)',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'var(--text)',
          font: { family: 'Inter', size: 12 }
        }
      }
    }
  };

  // Severity count
  const getSeverityCount = (severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL') => {
    return testcases.filter(tc => tc.severity === severity).length;
  };

  const criticalCount = getSeverityCount('CRITICAL');
  const highCount = getSeverityCount('HIGH');
  const mediumCount = getSeverityCount('MEDIUM');
  const lowCount = getSeverityCount('LOW');

  // Chart 2: Severity Distribution
  const barData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Số lượng testcase',
        data: [criticalCount, highCount, mediumCount, lowCount],
        backgroundColor: [
          '#b91c1c', // Critical: Dark Red
          '#f97316', // High: Orange
          '#10b981', // Medium: Green
          '#3b82f6'  // Low: Blue
        ],
        borderRadius: 6
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'var(--text-secondary)', font: { family: 'Inter' } }
      },
      y: {
        grid: { color: 'var(--border)' },
        ticks: { color: 'var(--text-secondary)', stepSize: 5 }
      }
    }
  };

  // Module Progress list sorting
  const moduleProgress = modules.map(mod => {
    const modTcs = testcases.filter(tc => tc.moduleId === mod.id);
    const total = modTcs.length;
    const passed = modTcs.filter(tc => tc.status === 'PASS').length;
    const pending = modTcs.filter(tc => tc.status === 'PENDING').length;
    const failed = modTcs.filter(tc => tc.status === 'FAIL').length;
    const rate = total > 0 ? Math.round((passed / total) * 100) : 0;
    return { ...mod, rate, total, passed, pending, failed };
  });

  // Top pending modules
  const topPendingModules = [...moduleProgress]
    .filter(m => m.pending > 0)
    .sort((a, b) => b.pending - a.pending)
    .slice(0, 5);

  // Recent Failed Test Cases
  const recentFailed = testcases
    .filter(tc => tc.status === 'FAIL')
    .slice(0, 5);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Title */}
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>Dashboard</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Tổng quan tiến độ manual testing và chất lượng sản phẩm Green IMES.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px'
      }}>
        {/* Total Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--hover-bg)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: 'var(--text)' 
          }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Tổng Testcase</div>
            <div style={{ fontSize: '24px', fontWeight: 700 }}>{totalCases}</div>
          </div>
        </div>

        {/* Passed Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--color-pass-bg)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: 'var(--color-pass)' 
          }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Đã đạt (Passed)</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-pass)' }}>{passedCases}</div>
          </div>
        </div>

        {/* Failed Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--color-fail-bg)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: 'var(--color-fail)' 
          }}>
            <XCircle size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Lỗi (Failed)</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-fail)' }}>{failedCases}</div>
          </div>
        </div>

        {/* Pending Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--color-pending-bg)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: 'var(--color-pending)' 
          }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Chờ test (Pending)</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-pending)' }}>{pendingCases}</div>
          </div>
        </div>

        {/* Pass Rate Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--accent-bg)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' 
          }}>
            <span style={{ fontSize: '18px', fontWeight: 800 }}>%</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Tỷ lệ đạt (Pass Rate)</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{ fontSize: '24px', fontWeight: 700 }}>{passRate}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px'
      }} className="dashboard-grid">
        
        {/* Left Side: Charts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Charts Container */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '16px'
          }} className="charts-subgrid">
            
            {/* Status Doughnut */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '260px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px' }}>Trạng thái</h3>
              <div style={{ flex: 1, position: 'relative', height: '100%' }}>
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </div>

            {/* Severity Distribution */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '260px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px' }}>Độ nghiêm trọng</h3>
              <div style={{ flex: 1, position: 'relative', height: '100%' }}>
                <Bar data={barData} options={barOptions} />
              </div>
            </div>
          </div>

          {/* Module Progress Checklist Bar list */}
          <div className="card">
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Tiến độ theo Module</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {moduleProgress.map((mod) => (
                <div 
                  key={mod.id} 
                  onClick={() => setActiveModuleId(mod.id)}
                  style={{ cursor: 'pointer' }}
                  className="dashboard-module-item"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{
                        fontSize: '10px',
                        backgroundColor: 'var(--border)',
                        color: 'var(--text-secondary)',
                        padding: '1px 5px',
                        borderRadius: '3px'
                      }}>{mod.code}</span>
                      {mod.title}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: mod.rate === 100 ? 'var(--color-pass)' : 'var(--text)' }}>
                      {mod.rate}% ({mod.passed}/{mod.total})
                    </span>
                  </div>
                  
                  {/* Custom progress drawing like Markdown ████████ 100% */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{
                        width: `${mod.rate}%`,
                        height: '100%',
                        backgroundColor: mod.rate === 100 ? 'var(--color-pass)' : 'var(--accent)',
                        borderRadius: '4px',
                        transition: 'width 0.4s ease'
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Action Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Recent Failed Testcases */}
          <div className="card" style={{ flex: 1 }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={16} style={{ color: 'var(--color-fail)' }} />
              Kịch bản lỗi gần đây ({recentFailed.length})
            </h3>
            
            {recentFailed.length === 0 ? (
              <div style={{ padding: '24px 0', textDecoration: 'none', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '13px' }}>
                Tuyệt vời! Không có testcase nào bị lỗi.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {recentFailed.map((tc) => {
                  const mod = modules.find(m => m.id === tc.moduleId);
                  return (
                    <div
                      key={tc.id}
                      onClick={() => setActiveModuleId(tc.moduleId)}
                      style={{
                        padding: '12px',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        transition: 'all 0.15s ease'
                      }}
                      className="dashboard-failed-card"
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-fail)' }}>
                          {mod?.code} - {tc.title}
                        </span>
                        <span className={`badge ${tc.severity.toLowerCase()}`}>
                          {tc.severity}
                        </span>
                      </div>
                      <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {tc.description}
                      </p>
                      {tc.note && (
                        <div style={{ fontSize: '11px', backgroundColor: 'var(--card-bg)', padding: '4px 8px', borderRadius: '4px', borderLeft: '3px solid var(--color-fail)', marginTop: '4px', fontStyle: 'italic' }}>
                          Lỗi: {tc.note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pending Modules Top */}
          <div className="card">
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} style={{ color: 'var(--color-pending)' }} />
              Top Module còn nhiều kịch bản chờ
            </h3>
            
            {topPendingModules.length === 0 ? (
              <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '13px' }}>
                Đã hoàn thành 100% tất cả các module! 🎉
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {topPendingModules.map((mod) => (
                  <div
                    key={mod.id}
                    onClick={() => setActiveModuleId(mod.id)}
                    style={{
                      padding: '12px 14px',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.15s ease'
                    }}
                    className="pending-module-card"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        backgroundColor: 'var(--color-pending-bg)',
                        color: 'var(--color-pending)',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}>
                        {mod.code}
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>{mod.title}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
                      <span>Còn {mod.pending} kịch bản</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      <style>{`
        .dashboard-module-item:hover span {
          color: var(--accent) !important;
        }
        .dashboard-failed-card:hover, .pending-module-card:hover {
          border-color: var(--text-secondary) !important;
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }
        @media (max-width: 900px) {
          .charts-subgrid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
