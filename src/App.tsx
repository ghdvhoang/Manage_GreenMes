import { useState, useEffect } from 'react';
import initialData from './data/initialData.json';
import type { Module, Testcase, TestStatus, TestSeverity, Settings } from './data/types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ModulePage } from './components/ModulePage';

function App() {
  // 1. Data States (synced with localStorage, defaults to initial parsed data)
  const [modules, setModules] = useLocalStorage<Module[]>('gm-modules', initialData.modules as Module[]);
  const [testcases, setTestcases] = useLocalStorage<Testcase[]>('gm-testcases', initialData.testcases as Testcase[]);
  
  // 2. UI View States
  const [activeModuleId, setActiveModuleId] = useLocalStorage<string | null>('gm-active-module-id', null);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  
  // 3. Search & Filter States (lifted to App.tsx for sync with keyboard shortcuts)
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TestStatus | 'ALL'>('ALL');
  const [severityFilter, setSeverityFilter] = useState<TestSeverity | 'ALL'>('ALL');
  
  // 4. Preferences & Settings
  const [darkMode, setDarkMode] = useLocalStorage<boolean>(
    'gm-dark-mode', 
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  
  const [settings, setSettings] = useLocalStorage<Settings>('gm-settings', {
    defaultTesterName: 'Tester'
  });

  // Apply Dark Mode class to HTML tag
  useEffect(() => {
    const metaTheme = document.querySelector('meta[name="color-scheme"]');
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      if (metaTheme) metaTheme.setAttribute('content', 'dark');
      localStorage.setItem('color-scheme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      if (metaTheme) metaTheme.setAttribute('content', 'light');
      localStorage.setItem('color-scheme', 'light');
    }
  }, [darkMode]);

  // Listen to system theme changes in background
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only follow system if user has not explicitly set a preference
      const customTheme = localStorage.getItem('gm-dark-mode');
      if (!customTheme) {
        setDarkMode(e.matches);
      }
    };
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, [setDarkMode]);

  // Calculate visible test cases in the active module (used for keyboard navigation)
  const getVisibleTestcases = () => {
    if (!activeModuleId) return [];
    
    return testcases.filter(tc => {
      if (tc.moduleId !== activeModuleId) return false;
      if (statusFilter !== 'ALL' && tc.status !== statusFilter) return false;
      if (severityFilter !== 'ALL' && tc.severity !== severityFilter) return false;
      
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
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
  };

  const visibleTestcases = getVisibleTestcases();
  const visibleIds = visibleTestcases.map(tc => tc.id);

  // 5. Actions on testcases
  const handleStatusChange = (id: string, status: TestStatus) => {
    setTestcases(prev => prev.map(tc => {
      if (tc.id === id) {
        return {
          ...tc,
          status,
          tester: tc.tester ? tc.tester : settings.defaultTesterName,
          testedAt: new Date().toISOString()
        };
      }
      return tc;
    }));
  };

  const handleSeverityChange = (id: string, severity: TestSeverity) => {
    setTestcases(prev => prev.map(tc => {
      if (tc.id === id) {
        return { ...tc, severity };
      }
      return tc;
    }));
  };

  const handleTesterChange = (id: string, tester: string) => {
    setTestcases(prev => prev.map(tc => {
      if (tc.id === id) {
        return { ...tc, tester };
      }
      return tc;
    }));
  };

  const handleNoteChange = (id: string, note: string) => {
    setTestcases(prev => prev.map(tc => {
      if (tc.id === id) {
        return { ...tc, note };
      }
      return tc;
    }));
  };

  const handleDuplicate = (id: string) => {
    const originalIndex = testcases.findIndex(tc => tc.id === id);
    if (originalIndex === -1) return;

    const original = testcases[originalIndex];
    const duplicate: Testcase = {
      ...original,
      id: `tc-${original.moduleId}-dup-${Date.now()}`,
      title: `${original.title} (Copy)`,
      status: 'PENDING',
      tester: settings.defaultTesterName,
      testedAt: null,
      note: ''
    };

    setTestcases(prev => {
      const next = [...prev];
      next.splice(originalIndex + 1, 0, duplicate);
      return next;
    });
    
    // Set the new copy as active
    setActiveCardId(duplicate.id);
  };

  const handlePassAll = (filteredIds: string[]) => {
    setTestcases(prev => prev.map(tc => {
      if (filteredIds.includes(tc.id)) {
        return {
          ...tc,
          status: 'PASS',
          tester: tc.tester ? tc.tester : settings.defaultTesterName,
          testedAt: new Date().toISOString()
        };
      }
      return tc;
    }));
  };

  const handleFailAll = (filteredIds: string[]) => {
    setTestcases(prev => prev.map(tc => {
      if (filteredIds.includes(tc.id)) {
        return {
          ...tc,
          status: 'FAIL',
          tester: tc.tester ? tc.tester : settings.defaultTesterName,
          testedAt: new Date().toISOString()
        };
      }
      return tc;
    }));
  };

  const handleResetModule = () => {
    setTestcases(prev => prev.map(tc => {
      if (tc.moduleId === activeModuleId) {
        return {
          ...tc,
          status: 'PENDING',
          testedAt: null,
          note: '',
          tester: ''
        };
      }
      return tc;
    }));
  };

  const resetAllData = () => {
    setModules(initialData.modules as Module[]);
    setTestcases(initialData.testcases as Testcase[]);
    setActiveModuleId(null);
    setActiveCardId(null);
    setSearchQuery('');
  };

  // 6. Keyboard navigation callbacks
  const handleNextCard = () => {
    if (visibleIds.length === 0) return;
    if (!activeCardId) {
      setActiveCardId(visibleIds[0]);
      return;
    }
    const idx = visibleIds.indexOf(activeCardId);
    if (idx === -1) {
      setActiveCardId(visibleIds[0]);
    } else if (idx < visibleIds.length - 1) {
      setActiveCardId(visibleIds[idx + 1]);
    }
  };

  const handlePrevCard = () => {
    if (visibleIds.length === 0) return;
    if (!activeCardId) {
      setActiveCardId(visibleIds[visibleIds.length - 1]);
      return;
    }
    const idx = visibleIds.indexOf(activeCardId);
    if (idx === -1) {
      setActiveCardId(visibleIds[visibleIds.length - 1]);
    } else if (idx > 0) {
      setActiveCardId(visibleIds[idx - 1]);
    }
  };

  const handleSetStatus = (status: TestStatus) => {
    if (!activeCardId) return;
    handleStatusChange(activeCardId, status);
  };

  // Hook shortcuts only when in module view and not focused on input fields
  useKeyboardShortcuts({
    onPass: () => handleSetStatus('PASS'),
    onFail: () => handleSetStatus('FAIL'),
    onPending: () => handleSetStatus('PENDING'),
    onNext: handleNextCard,
    onPrev: handlePrevCard,
    onSearch: () => {
      const searchInput = document.querySelector('header input') as HTMLInputElement;
      searchInput?.focus();
    }
  }, activeModuleId !== null);

  // Reset active card highlight when changing modules
  useEffect(() => {
    setActiveCardId(null);
    setStatusFilter('ALL');
    setSeverityFilter('ALL');
  }, [activeModuleId]);

  // 7. Import / Export Handlers
  const exportData = (format: 'json' | 'csv') => {
    if (format === 'json') {
      const dataStr = JSON.stringify({ modules, testcases }, null, 2);
      downloadFile(dataStr, 'green-imes-test-data.json', 'application/json');
    } else {
      const csvStr = convertToCSV(testcases, modules);
      downloadFile(csvStr, 'green-imes-test-report.csv', 'text/csv;charset=utf-8;');
    }
  };

  const exportModuleData = (moduleId: string, format: 'json' | 'csv') => {
    const mod = modules.find(m => m.id === moduleId);
    const modTcs = testcases.filter(tc => tc.moduleId === moduleId);
    const filename = `green-imes-${mod?.code || 'module'}-test-report`;

    if (format === 'json') {
      const dataStr = JSON.stringify({ module: mod, testcases: modTcs }, null, 2);
      downloadFile(dataStr, `${filename}.json`, 'application/json');
    } else {
      const csvStr = convertToCSV(modTcs, modules);
      downloadFile(csvStr, `${filename}.csv`, 'text/csv;charset=utf-8;');
    }
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    fileReader.readAsText(files[0], "UTF-8");
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && Array.isArray(parsed.modules) && Array.isArray(parsed.testcases)) {
          setModules(parsed.modules);
          setTestcases(parsed.testcases);
          alert('Nhập dữ liệu thành công!');
        } else {
          alert('Sai định dạng tệp JSON. Vui lòng nhập đúng file xuất ra từ ứng dụng.');
        }
      } catch (err) {
        alert('Lỗi phân tích cú pháp tệp tin JSON.');
      }
    };
  };

  // Helper download trigger
  const downloadFile = (content: string, filename: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Helper CSV convert
  const convertToCSV = (tcs: Testcase[], mods: Module[]) => {
    const headers = ['Mã Module', 'Tên Module', 'Chức năng nhỏ', 'Kịch bản', 'Chi tiết kịch bản', 'Trạng thái', 'Độ nghiêm trọng', 'Tester', 'Ghi chú', 'Thời điểm Test'];
    const rows = tcs.map(tc => {
      const mod = mods.find(m => m.id === tc.moduleId);
      return [
        mod?.code || '',
        mod?.title || '',
        tc.subFeature,
        tc.title,
        tc.description,
        tc.status,
        tc.severity,
        tc.tester,
        tc.note,
        tc.testedAt || ''
      ];
    });

    const csvContent = [headers, ...rows]
      .map(row => row.map(val => `"${val.replace(/"/g, '""')}"`).join(','))
      .join('\n');

    return '\uFEFF' + csvContent; // Excel UTF-8 BOM
  };

  const activeModule = modules.find(m => m.id === activeModuleId);

  return (
    <div className="app-container">
      
      {/* 1. Sidebar Nav */}
      <Sidebar
        modules={modules}
        testcases={testcases}
        activeModuleId={activeModuleId}
        setActiveModuleId={setActiveModuleId}
      />

      {/* 2. Content view wrapper */}
      <div className="main-wrapper">
        
        {/* Sticky Header */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
          exportData={exportData}
          importData={importData}
          settings={settings}
          updateSettings={setSettings}
          resetAllData={resetAllData}
        />

        {/* Dynamic Main View */}
        <main className="content-container custom-scrollbar">
          {!activeModuleId ? (
            <Dashboard
              modules={modules}
              testcases={testcases}
              setActiveModuleId={setActiveModuleId}
            />
          ) : (
            activeModule ? (
              <ModulePage
                module={activeModule}
                testcases={testcases.filter(tc => tc.moduleId === activeModuleId)}
                activeCardId={activeCardId}
                setActiveCardId={setActiveCardId}
                onStatusChange={handleStatusChange}
                onSeverityChange={handleSeverityChange}
                onTesterChange={handleTesterChange}
                onNoteChange={handleNoteChange}
                onDuplicate={handleDuplicate}
                onPassAll={handlePassAll}
                onFailAll={handleFailAll}
                onResetModule={handleResetModule}
                exportModuleData={exportModuleData}
                globalSearchQuery={searchQuery}
              />
            ) : (
              <div style={{ padding: '40px', textAlign: 'center' }}>
                Module không tồn tại.
              </div>
            )
          )}
        </main>
        
      </div>
      
    </div>
  );
}

export default App;
