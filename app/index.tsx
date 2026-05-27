import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useFlockStore } from '../store/flockStore';

export default function Root() {
  const router = useRouter();
  const onboardingDone = useFlockStore((s) => s.onboardingDone);

  useEffect(() => {
    // Attente hydration Zustand avant redirect
    const timeout = setTimeout(() => {
      if (onboardingDone) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding');
      }
    }, 50);
    return () => clearTimeout(timeout);
  }, [onboardingDone]);

  return null;
}
