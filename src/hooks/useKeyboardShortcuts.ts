import { useEffect } from 'react';

interface ShortcutHandlers {
  onPass?: () => void;
  onFail?: () => void;
  onPending?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onSearch?: (e: KeyboardEvent) => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers, enabled: boolean = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in input/textarea/select
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT' ||
        activeEl.getAttribute('contenteditable') === 'true'
      );

      // Ctrl + K / Cmd + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (handlers.onSearch) {
          e.preventDefault();
          handlers.onSearch(e);
        }
        return;
      }

      // If user is actively typing in a text field, ignore status & navigation hotkeys
      if (isTyping) return;

      const key = e.key.toLowerCase();

      switch (key) {
        case 'p':
          if (handlers.onPass) {
            e.preventDefault();
            handlers.onPass();
          }
          break;
        case 'f':
          if (handlers.onFail) {
            e.preventDefault();
            handlers.onFail();
          }
          break;
        case 'n':
          if (handlers.onPending) {
            e.preventDefault();
            handlers.onPending();
          }
          break;
        case 'arrowdown':
          if (handlers.onNext) {
            e.preventDefault();
            handlers.onNext();
          }
          break;
        case 'arrowup':
          if (handlers.onPrev) {
            e.preventDefault();
            handlers.onPrev();
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlers, enabled]);
}
