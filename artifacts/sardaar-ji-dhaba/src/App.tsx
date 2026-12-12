import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { CookieConsent, Meta, Shell } from '@/components/Layout';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { locations } from '@/data/content';
import { captureUtmParams } from '@/lib/analytics';
import AdminPage from '@/pages/AdminPage';
import { BlogArticlePage, BlogPage } from '@/pages/BlogPages';
import {
  AboutPage,
  ContactPage,
  GalleryPage,
  LegalPage,
  LocationsPage,
  MenuPage,
  NotFoundPage,
  RestaurantConsultingPage,
  SuccessStoryPage,
} from '@/pages/BrandPages';
import FranchiseApplyPage from '@/pages/FranchiseApplyPage';
import FranchiseFormatsPage from '@/pages/FranchiseFormatsPage';
import FranchisePage from '@/pages/FranchisePage';
import FranchiseProcessPage from '@/pages/FranchiseProcessPage';
import HomePage from '@/pages/HomePage';
import NoidaPage from '@/pages/noida';
import PrayagrajPage from '@/pages/prayagraj';
import WhySardaarJiPage from '@/pages/WhySardaarJiPage';

const queryClient = new QueryClient();

function LocationDetail() {
  const { city } = useParams<{ city: string }>();
  const place = locations.find((item) => item.id === city);
  if (!place) return <NotFoundPage />;
  const page = place.id === 'noida' ? <NoidaPage /> : <PrayagrajPage />;
  return (
    <Shell>
      <Meta
        title={`Punjabi Restaurant in ${place.city} | Sardaar Ji Dhaba`}
        description={`Visit Sardaar Ji Dhaba in ${place.city} for Punjabi and North Indian food, outlet details and directions.`}
        image={`/images/og/${place.id}-1200x630.jpg`}
      />
      {page}
    </Shell>
  );
}

function Router() {
  const [location] = useLocation();
  useEffect(() => {
    captureUtmParams();
  }, [location]);

  return (
    <ErrorBoundary resetKey={location}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/franchise" component={FranchisePage} />
        <Route path="/franchise/formats" component={FranchiseFormatsPage} />
        <Route path="/franchise/process" component={FranchiseProcessPage} />
        <Route path="/franchise/apply" component={FranchiseApplyPage} />
        <Route path="/why-sardaar-ji" component={WhySardaarJiPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/success-story" component={SuccessStoryPage} />
        <Route path="/menu" component={MenuPage} />
        <Route path="/gallery" component={GalleryPage} />
        <Route path="/locations" component={LocationsPage} />
        <Route path="/locations/:city" component={LocationDetail} />
        <Route path="/restaurant-consulting" component={RestaurantConsultingPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/blog/:slug" component={BlogArticlePage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/privacy-policy">
          <LegalPage />
        </Route>
        <Route path="/terms-and-conditions">
          <LegalPage terms />
        </Route>
        <Route path="/admin" component={AdminPage} />
        <Route component={NotFoundPage} />
      </Switch>
    </ErrorBoundary>
  );
}

function App({ staticPath }: { staticPath?: string } = {}) {
  const locationHook = staticPath
    ? Object.assign(
        (): [string, (path: string, ...args: any[]) => any] => [staticPath, () => undefined],
        { searchHook: () => '' },
      )
    : undefined;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter hook={locationHook} base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <CookieConsent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
