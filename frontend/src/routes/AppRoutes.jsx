import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { LoadingState } from '../components/common/LoadingState';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/HomePage';

const AboutPage = lazy(() => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AdminDashboardPage = lazy(() =>
  import('../pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const ArchivesPage = lazy(() =>
  import('../pages/ArchivesPage').then((m) => ({ default: m.ArchivesPage }))
);
const AudioStoriesPage = lazy(() =>
  import('../pages/AudioStoriesPage').then((m) => ({ default: m.AudioStoriesPage }))
);
const LoginPage = lazy(() => import('../pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() =>
  import('../pages/AuthPages').then((m) => ({ default: m.RegisterPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('../pages/AuthPages').then((m) => ({ default: m.ForgotPasswordPage }))
);
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ContributorDashboardPage = lazy(() =>
  import('../pages/ContributorDashboardPage').then((m) => ({
    default: m.ContributorDashboardPage,
  }))
);
const ContributionsPage = lazy(() =>
  import('../pages/ContributionsPage').then((m) => ({ default: m.ContributionsPage }))
);
const DesignFoundationPage = lazy(() =>
  import('../pages/DesignFoundationPage').then((m) => ({ default: m.DesignFoundationPage }))
);
const EventDetailPage = lazy(() =>
  import('../pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage }))
);
const EventsPage = lazy(() =>
  import('../pages/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const ExploreRegionsPage = lazy(() =>
  import('../pages/ExploreRegionsPage').then((m) => ({ default: m.ExploreRegionsPage }))
);
const FeedbackPage = lazy(() =>
  import('../pages/FeedbackPage').then((m) => ({ default: m.FeedbackPage }))
);
const HistoricalSiteDetailPage = lazy(() =>
  import('../pages/HistoricalSiteDetailPage').then((m) => ({
    default: m.HistoricalSiteDetailPage,
  }))
);
const HistoricalSitesPage = lazy(() =>
  import('../pages/HistoricalSitesPage').then((m) => ({ default: m.HistoricalSitesPage }))
);
const LegalPage = lazy(() => import('../pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const ModulePlaceholderPage = lazy(() =>
  import('../pages/ModulePlaceholderPage').then((m) => ({ default: m.ModulePlaceholderPage }))
);
const PersonalitiesPage = lazy(() =>
  import('../pages/PersonalitiesPage').then((m) => ({ default: m.PersonalitiesPage }))
);
const PersonalityDetailPage = lazy(() =>
  import('../pages/PersonalityDetailPage').then((m) => ({ default: m.PersonalityDetailPage }))
);
const ThenAndNowPage = lazy(() =>
  import('../pages/ThenAndNowPage').then((m) => ({ default: m.ThenAndNowPage }))
);
const TimelinePage = lazy(() =>
  import('../pages/TimelinePage').then((m) => ({ default: m.TimelinePage }))
);

function RouteLoader() {
  return (
    <section className="py-20">
      <Container size="narrow">
        <LoadingState message="Loading page..." />
      </Container>
    </section>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/design-system" element={<DesignFoundationPage />} />
          <Route path="/historical-sites" element={<HistoricalSitesPage />} />
          <Route path="/historical-sites/:slug" element={<HistoricalSiteDetailPage />} />
          <Route path="/regions" element={<ExploreRegionsPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/personalities" element={<PersonalitiesPage />} />
          <Route path="/personalities/:slug" element={<PersonalityDetailPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/archives" element={<ArchivesPage />} />
          <Route path="/then-and-now" element={<ThenAndNowPage />} />
          <Route path="/audio-stories" element={<AudioStoriesPage />} />
          <Route path="/contribute" element={<ContributionsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route
            path="*"
            element={
              <ModulePlaceholderPage
                isNotFound
                title="Page Not Found"
                description="The page you are looking for does not exist in the Zanzibar Historical Atlas."
              />
            }
          />
        </Route>

        {/* Clean full-screen Auth routes without Navbar or Footer */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/admin/login" element={<Navigate to="/login" replace />} />

        {/* Dedicated Separate Dashboard Layouts */}
        <Route path="/contributor/dashboard" element={<ContributorDashboardPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      </Routes>
    </Suspense>
  );
}
