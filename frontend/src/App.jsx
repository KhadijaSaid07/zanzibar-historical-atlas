import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { OfflineBanner } from './components/common/OfflineBanner';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <LanguageProvider>
            <BrowserRouter>
              <AppRoutes />
              <OfflineBanner />
            </BrowserRouter>
          </LanguageProvider>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
