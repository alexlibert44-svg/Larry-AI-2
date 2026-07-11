import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Toaster } from 'sonner';

import { AppLayout } from '@/components/layout/AppLayout';
import { OnboardingLayout } from '@/components/layout/OnboardingLayout';

// Onboarding Pages
import Splash from '@/pages/onboarding/Splash';
import Welcome from '@/pages/onboarding/Welcome';
import Questionnaire from '@/pages/onboarding/Questionnaire';
import MeetLarry from '@/pages/onboarding/MeetLarry';
import TeamSetup from '@/pages/onboarding/TeamSetup';
import LifestylePlan from '@/pages/onboarding/LifestylePlan';
import PlanApproval from '@/pages/onboarding/PlanApproval';

// Main Pages
import LarryDashboard from '@/pages/main/LarryDashboard';
import LarryTasks from '@/pages/main/LarryTasks';
import LarryHabits from '@/pages/main/LarryHabits';
import SenseiDashboard from '@/pages/main/SenseiDashboard';
import HassanDashboard from '@/pages/main/HassanDashboard';
import DrNeoDashboard from '@/pages/main/DrNeoDashboard';
import NotFound from '@/pages/not-found';
import AuthGuard from '@/components/auth/AuthGuard';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function MainRouter() {
  return (
    <Switch>
      {/* Onboarding Flow */}
      <Route path="/onboarding/splash">
        <OnboardingLayout><Splash /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/welcome">
        <OnboardingLayout><Welcome /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/questionnaire">
        <OnboardingLayout><Questionnaire /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/meet-larry">
        <OnboardingLayout><MeetLarry /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/team-setup">
        <OnboardingLayout><TeamSetup /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/lifestyle-plan">
        <OnboardingLayout><LifestylePlan /></OnboardingLayout>
      </Route>
      <Route path="/onboarding/plan-approval">
        <OnboardingLayout><PlanApproval /></OnboardingLayout>
      </Route>

      {/* Main App */}
      <Route path="/">
        <AuthGuard>
          <AppLayout>
            <LarryDashboard />
          </AppLayout>
        </AuthGuard>
      </Route>
      <Route path="/tasks">
        <AuthGuard>
          <AppLayout>
            <LarryTasks />
          </AppLayout>
        </AuthGuard>
      </Route>
      <Route path="/habits">
        <AuthGuard>
          <AppLayout>
            <LarryHabits />
          </AppLayout>
        </AuthGuard>
      </Route>
      <Route path="/sensei">
        <AuthGuard>
          <AppLayout>
            <SenseiDashboard />
          </AppLayout>
        </AuthGuard>
      </Route>
      <Route path="/hassan">
        <AuthGuard>
          <AppLayout>
            <HassanDashboard />
          </AppLayout>
        </AuthGuard>
      </Route>
      <Route path="/drneo">
        <AuthGuard>
          <AppLayout>
            <DrNeoDashboard />
          </AppLayout>
        </AuthGuard>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <MainRouter />
      </WouterRouter>
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}

export default App;
