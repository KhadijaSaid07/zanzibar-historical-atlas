import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

/**
 * Subtle floating indicator shown only when the browser is offline.
 */
export function OfflineBanner() {
  const [offline, setOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-medium text-ivory shadow-lg ring-1 ring-sandstone/40"
    >
      <WifiOff className="h-3.5 w-3.5 text-sandstone" aria-hidden="true" />
      <span>Offline Mode - Saved content and local drafts remain available</span>
    </div>
  );
}
