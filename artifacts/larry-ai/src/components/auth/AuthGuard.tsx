import { useLocation } from "wouter";
import { useGetProfile } from "@workspace/api-client-react";
import React, { useEffect } from "react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const { data: profile, isLoading, error } = useGetProfile();

  useEffect(() => {
    if (isLoading) return;
    
    // If not authenticated or profile fails (e.g. 401), or profile doesn't exist
    if (error || !profile) {
      // In a real app we'd redirect to /login, but here onboarding is our entry
      // If we got a 401/404, we might just be a new user. We should go to splash.
      setLocation("/onboarding/splash");
      return;
    }

    if (!profile.onboardingCompleted) {
      setLocation("/onboarding/welcome");
    } else if (!profile.teamSetupCompleted) {
      setLocation("/onboarding/team-setup");
    } else if (!profile.lifestylePlanCompleted) {
      setLocation("/onboarding/lifestyle-plan");
    }
  }, [profile, isLoading, error, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  // If we have a profile and it's fully complete, render children
  if (profile?.lifestylePlanCompleted) {
    return <>{children}</>;
  }

  return null;
}
