import React, { useRef, useState } from 'react';
import { 
  Search, 
  Sun, 
  Moon, 
  Download, 
  Upload, 
  Settings as SettingsIcon, 
  FolderKanban,
  Keyboard
} from 'lucide-react';
import type { Settings } from '../data/types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  exportData: (format: 'json' | 'csv') => void;
  importData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  settings: Settings;
  updateSettings: (settings: Settings) => void;
  resetAllData: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  darkMode,
  toggleDarkMode,
  exportData,
  importData,
  settings,
  updateSettings,
  resetAllData
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [testerName, setTesterName] = useState(settings.defaultTesterName);

  // Hook global hotkey Ctrl+K to focus search input
  React.useEffect(() => {
    const handleGlobalSearchFocus = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalSearchFocus);
    return () => window.removeEventListener('keydown', handleGlobalSearchFocus);
  }, []);

  const handleSaveSettings = () => {
    updateSettings({ defaultTesterName: testerName.trim() });
    setShowSettingsModal(false);
  };

  const handleResetConfirm = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử test và đặt lại dữ liệu gốc từ file Markdown?')) {
      resetAllData();
      setShowSettingsModal(false);
    }
  };

  return (
    <>
      <header className="header" style={{
        position: 'fixed',
        top: 0,
        right: 0,
        left: 0,
        height: '64px',
        backgroundColor: 'var(--header-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 100
      }}>
        {/* Logo Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            backgroundColor: 'var(--accent)',
            color: 'white',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FolderKanban size={18} />
          </div>
          <div>
            <span style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '-0.02em' }}>
              GREEN IMES
            </span>
            <span style={{ 
              fontSize: '11px', 
              color: 'var(--text-secondary)', 
              display: 'block', 
              lineHeight: 1, 
              fontWeight: 500 
            }}>
              Test Manager
            </span>
          </div>
        </div>

        {/* Realtime Search Bar */}
        <div style={{ 
          position: 'relative', 
          width: '100%', 
          maxWidth: '380px',
          margin: '0 20px'
        }}>
          <Search 
            size={16} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-secondary)' 
            }} 
          />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Tìm kiếm nhanh... (Ctrl + K)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              paddingLeft: '38px',
              paddingRight: '45px',
              height: '38px',
              fontSize: '13.5px'
            }}
          />
          <div style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '2px 5px',
            fontSize: '10px',
            backgroundColor: 'var(--bg)',
            color: 'var(--text-secondary)',
            pointerEvents: 'none',
            fontWeight: 600
          }}>
            ⌘K
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Dark Mode Toggle */}
          <button 
            onClick={toggleDarkMode} 
            className="icon-only" 
            title="Chuyển chế độ sáng/tối"
            style={{ height: '38px', width: '38px', justifyContent: 'center' }}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Help Modal Trigger */}
          <button 
            onClick={() => setShowHelpModal(true)} 
            className="icon-only" 
            title="Xem phím tắt bàn phím"
            style={{ height: '38px', width: '38px', justifyContent: 'center' }}
          >
            <Keyboard size={16} />
          </button>

          {/* Export Selector */}
          <div style={{ position: 'relative' }} className="export-dropdown-container">
            <button style={{ height: '38px' }} title="Xuất báo cáo test">
              <Download size={16} />
              <span className="hide-mobile">Export</span>
            </button>
            <div className="dropdown-menu" style={{
              position: 'absolute',
              right: 0,
              top: '42px',
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              boxShadow: 'var(--shadow)',
              display: 'none',
              flexDirection: 'column',
              minWidth: '150px',
              zIndex: 10
            }}>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); exportData('json'); }}
                style={{ padding: '8px 12px', fontSize: '13px', textDecoration: 'none', color: 'var(--text)', display: 'block', borderBottom: '1px solid var(--border)' }}
              >
                Xuất file JSON
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); exportData('csv'); }}
                style={{ padding: '8px 12px', fontSize: '13px', textDecoration: 'none', color: 'var(--text)', display: 'block' }}
              >
                Xuất file CSV (Excel)
              </a>
            </div>
            <style>{`
              .export-dropdown-container:hover .dropdown-menu {
                display: flex;
              }
              @media (max-width: 640px) {
                .hide-mobile { display: none; }
              }
            `}</style>
          </div>

          {/* Import Button */}
          <button 
            onClick={() => fileInputRef.current?.click()} 
            style={{ height: '38px' }} 
            title="Nhập dữ liệu JSON"
          >
            <Upload size={16} />
            <span className="hide-mobile">Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={importData}
            style={{ display: 'none' }}
          />

          {/* Settings Trigger */}
          <button 
            onClick={() => setShowSettingsModal(true)} 
            className="icon-only" 
            title="Cài đặt hệ thống"
            style={{ height: '38px', width: '38px', justifyContent: 'center' }}
          >
            <SettingsIcon size={16} />
          </button>
        </div>
      </header>

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Cài đặt hệ thống</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '13px', 
                fontWeight: 600, 
                marginBottom: '6px',
                color: 'var(--text-secondary)'
              }}>
                Tên Tester mặc định
              </label>
              <input
                type="text"
                placeholder="Nhập tên của bạn..."
                value={testerName}
                onChange={(e) => setTesterName(e.target.value)}
              />
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                Tên này sẽ tự động điền khi bạn thay đổi trạng thái test case.
              </span>
            </div>

            <div style={{ 
              borderTop: '1px solid var(--border)', 
              paddingTop: '16px',
              marginTop: '16px',
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <button 
                onClick={handleResetConfirm} 
                style={{ 
                  backgroundColor: 'var(--color-fail-bg)', 
                  borderColor: 'var(--color-fail-border)',
                  color: 'var(--color-fail)',
                  fontSize: '13px'
                }}
              >
                Reset Dữ liệu
              </button>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setShowSettingsModal(false)} style={{ fontSize: '13px' }}>
                  Hủy
                </button>
                <button onClick={handleSaveSettings} className="primary" style={{ fontSize: '13px' }}>
                  Lưu cài đặt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Help Modal */}
      {showHelpModal && (
        <div className="modal-overlay" onClick={() => setShowHelpModal(false)}>
          <div className="modal-content" style={{ maxWidth: '400px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px' }}>
              <Keyboard size={20} className="text-accent" />
              Phím tắt Bàn phím
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <span style={{ fontSize: '13.5px' }}>Đánh dấu <strong>PASS</strong></span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>P</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <span style={{ fontSize: '13.5px' }}>Đánh dấu <strong>FAIL</strong></span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>F</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <span style={{ fontSize: '13.5px' }}>Đánh dấu <strong>PENDING</strong></span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>N</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <span style={{ fontSize: '13.5px' }}>Chọn test case tiếp theo</span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>↓ (Mũi tên Xuống)</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                <span style={{ fontSize: '13.5px' }}>Chọn test case trước đó</span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>↑ (Mũi tên Lên)</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '4px' }}>
                <span style={{ fontSize: '13.5px' }}>Tập trung ô Tìm kiếm</span>
                <kbd style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--bg)', fontWeight: 600, fontSize: '12px' }}>Ctrl + K</kbd>
              </div>
            </div>

            <div style={{ 
              borderTop: '1px solid var(--border)', 
              paddingTop: '16px',
              marginTop: '16px',
              display: 'flex', 
              justifyContent: 'flex-end'
            }}>
              <button onClick={() => setShowHelpModal(false)} className="primary" style={{ fontSize: '13px' }}>
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
