import React, { useState, useEffect } from 'react';
import { 
  RotateCcw, 
  Check, 
  X, 
  Download 
} from 'lucide-react';
import type { Module, Testcase, TestStatus, TestSeverity } from '../data/types';
import { TestcaseCard } from './TestcaseCard';

interface ModulePageProps {
  module: Module;
  testcases: Testcase[]; // All testcases for this module
  activeCardId: string | null;
  setActiveCardId: (id: string | null) => void;
  onStatusChange: (id: string, status: TestStatus) => void;
  onSeverityChange: (id: string, severity: TestSeverity) => void;
  onTesterChange: (id: string, name: string) => void;
  onNoteChange: (id: string, note: string) => void;
  onDuplicate: (id: string) => void;
  onPassAll: (filteredIds: string[]) => void;
  onFailAll: (filteredIds: string[]) => void;
  onResetModule: () => void;
  exportModuleData: (moduleId: string, format: 'json' | 'csv') => void;
  globalSearchQuery: string;
}

export const ModulePage: React.FC<ModulePageProps> = ({
  module,
  testcases,
  activeCardId,
  setActiveCardId,
  onStatusChange,
  onSeverityChange,
  onTesterChange,
  onNoteChange,
  onDuplicate,
  onPassAll,
  onFailAll,
  onResetModule,
  exportModuleData,
  globalSearchQuery
}) => {
  const [statusFilter, setStatusFilter] = useState<TestStatus | 'ALL'>('ALL');
  const [severityFilter, setSeverityFilter] = useState<TestSeverity | 'ALL'>('ALL');

  // Filter test cases based on search and selected filter criteria
  const filteredTestcases = testcases.filter(tc => {
    // 1. Status Filter
    if (statusFilter !== 'ALL' && tc.status !== statusFilter) return false;
    
    // 2. Severity Filter
    if (severityFilter !== 'ALL' && tc.severity !== severityFilter) return false;
    
    // 3. Search text (checks global search input)
    if (globalSearchQuery.trim() !== '') {
      const q = globalSearchQuery.toLowerCase();
      const matchTitle = tc.title.toLowerCase().includes(q);
      const matchDesc = tc.description.toLowerCase().includes(q);
      const matchSub = tc.subFeature.toLowerCase().includes(q);
      const matchNote = tc.note.toLowerCase().includes(q);
      const matchSeverity = tc.severity.toLowerCase() === q;
      const matchStatus = tc.status.toLowerCase() === q;
      const matchTester = tc.tester.toLowerCase().includes(q);
      
      if (!matchTitle && !matchDesc && !matchSub && !matchNote && !matchSeverity && !matchStatus && !matchTester) {
        return false;
      }
    }
    
    return true;
  });

  // Export filtered ids to App.tsx for Arrow Up/Down navigation
  const filteredIds = filteredTestcases.map(tc => tc.id);

  // Set the first item as active when the list of filtered test cases changes
  useEffect(() => {
    if (filteredIds.length > 0) {
      if (!activeCardId || !filteredIds.includes(activeCardId)) {
        setActiveCardId(filteredIds[0]);
      }
    } else {
      setActiveCardId(null);
    }
  }, [testcases, statusFilter, severityFilter, globalSearchQuery, module.id]);

  // Compute stats for progress display
  const totalCount = testcases.length;
  const passedCount = testcases.filter(tc => tc.status === 'PASS').length;
  const failedCount = testcases.filter(tc => tc.status === 'FAIL').length;
  const pendingCount = testcases.filter(tc => tc.status === 'PENDING').length;
  const progressPercent = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 0;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Module Title & Overview */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{
              fontSize: '13px',
              fontWeight: 800,
              backgroundColor: 'var(--accent)',
              color: 'white',
              padding: '3px 8px',
              borderRadius: '6px'
            }}>
              {module.code}
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: 700 }}>{module.title}</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>{module.description}</p>
        </div>

        {/* Module Progress Stats */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          backgroundColor: 'var(--card-bg)',
          padding: '12px 18px',
          borderRadius: '12px',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)'
        }} className="module-stats-badge">
          <div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Passed Rate</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: progressPercent === 100 ? 'var(--color-pass)' : 'var(--text)' }}>
              {progressPercent}%
            </div>
          </div>
          <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--border)' }} />
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--color-pass)', fontWeight: 600 }}>PASS</div>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>{passedCount}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--color-fail)', fontWeight: 600 }}>FAIL</div>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>{failedCount}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--color-pending)', fontWeight: 600 }}>PENDING</div>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>{pendingCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ 
        width: '100%', 
        height: '6px', 
        backgroundColor: 'var(--border)', 
        borderRadius: '3px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${progressPercent}%`,
          height: '100%',
          backgroundColor: progressPercent === 100 ? 'var(--color-pass)' : 'var(--accent)',
          borderRadius: '3px',
          transition: 'width 0.3s ease'
        }} />
      </div>

      {/* Controls: Quick Actions & Filtering */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        backgroundColor: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '16px'
      }}>
        
        {/* Quick Actions Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => onPassAll(filteredIds)} 
              style={{
                backgroundColor: 'var(--color-pass-bg)',
                borderColor: 'var(--color-pass-border)',
                color: 'var(--color-pass)',
                fontSize: '12.5px'
              }}
              title="Đánh dấu đạt toàn bộ kịch bản đang hiển thị"
            >
              <Check size={14} />
              <span>PASS ALL</span>
            </button>
            <button 
              onClick={() => onFailAll(filteredIds)} 
              style={{
                backgroundColor: 'var(--color-fail-bg)',
                borderColor: 'var(--color-fail-border)',
                color: 'var(--color-fail)',
                fontSize: '12.5px'
              }}
              title="Đánh dấu lỗi toàn bộ kịch bản đang hiển thị"
            >
              <X size={14} />
              <span>FAIL ALL</span>
            </button>
            <button 
              onClick={() => {
                if (window.confirm('Đặt lại toàn bộ kết quả của module này về PENDING?')) {
                  onResetModule();
                }
              }} 
              style={{ fontSize: '12.5px' }}
              title="Khôi phục trạng thái chờ test cho toàn bộ kịch bản"
            >
              <RotateCcw size={14} />
              <span>RESET MODULE</span>
            </button>
          </div>

          <div style={{ position: 'relative' }} className="mod-export-dropdown">
            <button style={{ fontSize: '12.5px' }}>
              <Download size={14} />
              <span>Export Module</span>
            </button>
            <div className="mod-dropdown" style={{
              position: 'absolute',
              right: 0,
              top: '32px',
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              boxShadow: 'var(--shadow)',
              display: 'none',
              flexDirection: 'column',
              minWidth: '130px',
              zIndex: 10
            }}>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); exportModuleData(module.id, 'json'); }}
                style={{ padding: '6px 12px', fontSize: '12.5px', textDecoration: 'none', color: 'var(--text)', display: 'block', borderBottom: '1px solid var(--border)' }}
              >
                File JSON
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); exportModuleData(module.id, 'csv'); }}
                style={{ padding: '6px 12px', fontSize: '12.5px', textDecoration: 'none', color: 'var(--text)', display: 'block' }}
              >
                File CSV
              </a>
            </div>
            <style>{`
              .mod-export-dropdown:hover .mod-dropdown {
                display: flex;
              }
            `}</style>
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '4px 0' }} />

        {/* Local Filter Badges Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center'
        }}>
          {/* Status Filter buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>Status:</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {['ALL', 'PASS', 'FAIL', 'PENDING'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status as TestStatus | 'ALL')}
                  style={{
                    padding: '4px 10px',
                    fontSize: '12px',
                    backgroundColor: statusFilter === status ? 'var(--hover-bg)' : 'transparent',
                    borderColor: statusFilter === status ? 'var(--text-secondary)' : 'var(--border)',
                    fontWeight: statusFilter === status ? 600 : 400
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Severity Filter buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>Severity:</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSeverityFilter(sev as TestSeverity | 'ALL')}
                  style={{
                    padding: '4px 10px',
                    fontSize: '12px',
                    backgroundColor: severityFilter === sev ? 'var(--hover-bg)' : 'transparent',
                    borderColor: severityFilter === sev ? 'var(--text-secondary)' : 'var(--border)',
                    fontWeight: severityFilter === sev ? 600 : 400
                  }}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Test Cases Count and Search Context Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>
          Hiển thị <strong>{filteredTestcases.length}</strong> trên tổng số <strong>{totalCount}</strong> kịch bản
        </span>
        
        {globalSearchQuery && (
          <span style={{ fontSize: '12px', color: 'var(--accent)', fontStyle: 'italic' }}>
            Đang lọc theo từ khóa: "{globalSearchQuery}"
          </span>
        )}
      </div>

      {/* Cards List container */}
      {filteredTestcases.length === 0 ? (
        <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Không tìm thấy kịch bản nào khớp với điều kiện lọc hiện tại.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTestcases.map((tc) => (
            <TestcaseCard
              key={tc.id}
              testcase={tc}
              isActive={activeCardId === tc.id}
              onStatusChange={onStatusChange}
              onSeverityChange={onSeverityChange}
              onTesterChange={onTesterChange}
              onNoteChange={onNoteChange}
              onDuplicate={onDuplicate}
              onSelect={() => setActiveCardId(tc.id)}
            />
          ))}
        </div>
      )}

    </div>
  );
};
