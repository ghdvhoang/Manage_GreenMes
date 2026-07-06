import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  CopyCheck, 
  Layers, 
  User, 
  Calendar, 
  StickyNote 
} from 'lucide-react';
import type { Testcase, TestStatus, TestSeverity } from '../data/types';

interface TestcaseCardProps {
  testcase: Testcase;
  isActive: boolean;
  onStatusChange: (id: string, status: TestStatus) => void;
  onSeverityChange: (id: string, severity: TestSeverity) => void;
  onTesterChange: (id: string, name: string) => void;
  onNoteChange: (id: string, note: string) => void;
  onDuplicate: (id: string) => void;
  onSelect: () => void;
}

export const TestcaseCard: React.FC<TestcaseCardProps> = ({
  testcase,
  isActive,
  onStatusChange,
  onSeverityChange,
  onTesterChange,
  onNoteChange,
  onDuplicate,
  onSelect
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  // Scroll into view if keyboard navigation activates this card
  useEffect(() => {
    if (isActive) {
      const cardEl = document.getElementById(`card-${testcase.id}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [isActive, testcase.id]);

  const handleCopyNote = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!testcase.note) return;
    navigator.clipboard.writeText(testcase.note);
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2000);
  };

  const handleStatusClick = (status: TestStatus, e: React.MouseEvent) => {
    e.stopPropagation();
    onStatusChange(testcase.id, status);
  };

  // Get status color representation
  const getStatusBorderColor = () => {
    switch (testcase.status) {
      case 'PASS': return 'var(--color-pass)';
      case 'FAIL': return 'var(--color-fail)';
      case 'PENDING': return 'var(--color-pending)';
      default: return 'var(--border)';
    }
  };

  const formatTestedTime = (isoString: string | null) => {
    if (!isoString) return 'Chưa test';
    const date = new Date(isoString);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + 
           date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };

  return (
    <div
      id={`card-${testcase.id}`}
      onClick={() => {
        onSelect();
        // Option: toggle expand on card click
      }}
      className={`card ${isActive ? 'keyboard-active-card' : ''}`}
      style={{
        borderLeft: `4px solid ${getStatusBorderColor()}`,
        transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        cursor: 'default',
        position: 'relative'
      }}
    >
      {/* Card Header (Always Visible) */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          gap: '12px'
        }}
        onClick={(e) => {
          // Allow clicks on buttons/inputs inside the header without collapsing
          const target = e.target as HTMLElement;
          if (target.tagName !== 'BUTTON' && target.tagName !== 'INPUT' && target.tagName !== 'SELECT' && !target.closest('button')) {
            setIsExpanded(!isExpanded);
          }
        }}
      >
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '4px', overflow: 'hidden' }}>
          {/* Sub-Feature tag */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ 
              fontSize: '11px', 
              color: 'var(--text-secondary)', 
              fontWeight: 600,
              backgroundColor: 'var(--hover-bg)',
              padding: '2px 6px',
              borderRadius: '4px',
              maxWidth: '220px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {testcase.subFeature}
            </span>
            {testcase.tester && (
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <User size={10} />
                {testcase.tester}
              </span>
            )}
          </div>

          {/* Test Case Title */}
          <span style={{ 
            fontSize: '14.5px', 
            fontWeight: 600, 
            color: 'var(--text)',
            cursor: 'pointer' 
          }}>
            {testcase.title}
          </span>
        </div>

        {/* Badges & Expand icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          {/* Severity Badge */}
          <span className={`badge ${testcase.severity.toLowerCase()}`}>
            {testcase.severity}
          </span>

          {/* Status Badge */}
          <span className={`badge ${testcase.status.toLowerCase()}`}>
            {testcase.status}
          </span>

          {/* Tested time preview (Desktop) */}
          {testcase.testedAt && (
            <span className="hide-mobile" style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              {formatTestedTime(testcase.testedAt)}
            </span>
          )}

          {/* Expand/Collapse Button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="icon-only"
            style={{ padding: '4px', border: 'none', backgroundColor: 'transparent' }}
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div 
          className="animate-fade-in"
          style={{ 
            borderTop: '1px solid var(--border)',
            paddingTop: '14px',
            marginTop: '4px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          {/* Description */}
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>Chi tiết kịch bản:</div>
            <p style={{ fontSize: '13.5px', color: 'var(--text)' }}>
              {testcase.description}
            </p>
          </div>

          {/* Status and Severity Controllers */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
          }} className="controllers-grid">
            
            {/* Status Selector */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Cập nhật kết quả:</div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={(e) => handleStatusClick('PASS', e)}
                  style={{
                    flex: 1,
                    backgroundColor: testcase.status === 'PASS' ? 'var(--color-pass-bg)' : 'transparent',
                    borderColor: testcase.status === 'PASS' ? 'var(--color-pass)' : 'var(--border)',
                    color: testcase.status === 'PASS' ? 'var(--color-pass)' : 'var(--text)',
                    fontWeight: testcase.status === 'PASS' ? 700 : 500,
                    justifyContent: 'center',
                    padding: '6px'
                  }}
                >
                  PASS
                </button>
                <button
                  onClick={(e) => handleStatusClick('FAIL', e)}
                  style={{
                    flex: 1,
                    backgroundColor: testcase.status === 'FAIL' ? 'var(--color-fail-bg)' : 'transparent',
                    borderColor: testcase.status === 'FAIL' ? 'var(--color-fail)' : 'var(--border)',
                    color: testcase.status === 'FAIL' ? 'var(--color-fail)' : 'var(--text)',
                    fontWeight: testcase.status === 'FAIL' ? 700 : 500,
                    justifyContent: 'center',
                    padding: '6px'
                  }}
                >
                  FAIL
                </button>
                <button
                  onClick={(e) => handleStatusClick('PENDING', e)}
                  style={{
                    flex: 1,
                    backgroundColor: testcase.status === 'PENDING' ? 'var(--color-pending-bg)' : 'transparent',
                    borderColor: testcase.status === 'PENDING' ? 'var(--color-pending)' : 'var(--border)',
                    color: testcase.status === 'PENDING' ? 'var(--color-pending)' : 'var(--text)',
                    fontWeight: testcase.status === 'PENDING' ? 700 : 500,
                    justifyContent: 'center',
                    padding: '6px'
                  }}
                >
                  PENDING
                </button>
              </div>
            </div>

            {/* Severity Selector */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Độ nghiêm trọng:</div>
              <select
                value={testcase.severity}
                onChange={(e) => onSeverityChange(testcase.id, e.target.value as TestSeverity)}
                style={{ height: '36px' }}
              >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
          </div>

          {/* Tester Name & Note */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
          }} className="tester-note-grid">
            
            {/* Tester Input */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Tester thực hiện:</div>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="Họ tên tester..."
                  value={testcase.tester}
                  onChange={(e) => onTesterChange(testcase.id, e.target.value)}
                  style={{ paddingLeft: '32px', height: '36px' }}
                />
                <User 
                  size={14} 
                  style={{ 
                    position: 'absolute', 
                    left: '10px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: 'var(--text-secondary)' 
                  }} 
                />
              </div>
            </div>

            {/* Tested Time */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Thời gian thực hiện:</div>
              <div style={{ 
                height: '36px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--bg)'
              }}>
                <Calendar size={14} />
                <span>{testcase.testedAt ? formatTestedTime(testcase.testedAt) : 'Chưa cập nhật'}</span>
              </div>
            </div>
          </div>

          {/* Fail Note / Log details */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <StickyNote size={12} />
                <span>Ghi chú test / Mô tả lỗi:</span>
              </div>
              
              {/* Copy Note button */}
              {testcase.note && (
                <button 
                  onClick={handleCopyNote}
                  style={{ 
                    padding: '2px 6px', 
                    fontSize: '11px', 
                    border: 'none', 
                    backgroundColor: 'transparent',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                  title="Sao chép nội dung ghi chú"
                >
                  {copiedNote ? <CopyCheck size={11} className="text-pass" /> : <Copy size={11} />}
                  <span>{copiedNote ? 'Đã chép' : 'Copy ghi chú'}</span>
                </button>
              )}
            </div>
            
            <textarea
              placeholder="Nhập chi tiết lỗi, kịch bản lỗi hoặc lưu ý kiểm thử tại đây..."
              value={testcase.note}
              onChange={(e) => onNoteChange(testcase.id, e.target.value)}
              rows={3}
              style={{ resize: 'vertical', fontSize: '13px' }}
            />
          </div>

          {/* Card bottom actions (Duplicate, etc.) */}
          <div style={{ 
            borderTop: '1px dashed var(--border)',
            paddingTop: '10px',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '8px'
          }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate(testcase.id);
              }}
              style={{
                fontSize: '12px',
                padding: '4px 8px',
                height: '28px'
              }}
              title="Nhân bản testcase này"
            >
              <Layers size={12} />
              <span>Duplicate</span>
            </button>
          </div>

        </div>
      )}
      <style>{`
        @media (max-width: 600px) {
          .controllers-grid, .tester-note-grid {
            grid-template-columns: 1fr !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </div>
  );
};
